interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface Context {
  request: Request;
  env: Env;
}

type Payload = Record<string, unknown>;
type Lang = "es" | "en";

interface ContactResult {
  ok: boolean;
  error?: string;
  status?: number;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const readString = (body: Payload, key: string, maxLength: number) => {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
};

const headerSafe = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const statusForError = (error: string) => {
  if (error === "email_not_configured") return 503;
  if (error === "send_failed") return 502;
  if (error === "invalid_payload" || error === "invalid_json") return 400;
  return 400;
};

const copy = {
  es: {
    successTitle: "Consulta enviada",
    successMessage:
      "Gracias. Recibimos su consulta y le responderemos a la brevedad.",
    errorTitle: "No pudimos enviar la consulta",
    errors: {
      invalid_name: "Ingrese su nombre (mínimo 2 caracteres).",
      invalid_email: "Ingrese un email válido.",
      invalid_message: "Cuéntenos un poco más (mínimo 10 caracteres).",
      captcha_required: "La verificación venció. Vuelva a intentarlo.",
      captcha_failed: "La verificación venció. Vuelva a intentarlo.",
      email_not_configured:
        "El formulario no está configurado todavía. Escriba a info@marlexing.com.",
      send_failed:
        "No pudimos enviar la consulta. Intente nuevamente o escriba a info@marlexing.com.",
      invalid_payload: "No pudimos procesar el formulario. Intente nuevamente.",
      invalid_json: "No pudimos procesar el formulario. Intente nuevamente.",
    },
    back: "Volver al formulario",
  },
  en: {
    successTitle: "Inquiry sent",
    successMessage:
      "Thank you. We received your inquiry and will get back to you shortly.",
    errorTitle: "We couldn't send your inquiry",
    errors: {
      invalid_name: "Please enter your name (at least 2 characters).",
      invalid_email: "Please enter a valid email address.",
      invalid_message: "Please tell us a little more (at least 10 characters).",
      captcha_required: "The verification expired. Please try again.",
      captcha_failed: "The verification expired. Please try again.",
      email_not_configured:
        "The form is not configured yet. Please email info@marlexing.com.",
      send_failed:
        "We couldn't send your inquiry. Try again or email info@marlexing.com.",
      invalid_payload: "We couldn't process the form. Please try again.",
      invalid_json: "We couldn't process the form. Please try again.",
    },
    back: "Back to the form",
  },
} as const;

const htmlPage = (
  lang: Lang,
  title: string,
  message: string,
  status: number,
) => {
  const backHref = lang === "en" ? "/en/#contacto" : "/#contacto";
  const body = `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${escapeHtml(title)} | Marlexing</title>
  </head>
  <body style="margin:0;background:#061a2c;color:#fff;font-family:Arial,Helvetica,sans-serif">
    <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:48px 24px">
      <div style="max-width:560px">
        <img src="/brand/logo-white.png" alt="Marlexing" width="816" height="161" style="width:220px;height:auto" />
        <h1 style="font-family:Georgia,serif;font-size:34px;line-height:1.15;margin:48px 0 16px">${escapeHtml(title)}</h1>
        <p style="font-size:17px;line-height:1.6;color:#d9e5ef;margin:0 0 28px">${escapeHtml(message)}</p>
        <a href="${backHref}" style="display:inline-block;background:#006ea8;color:#fff;text-decoration:none;padding:14px 22px;font-weight:600">${escapeHtml(copy[lang].back)}</a>
      </div>
    </main>
  </body>
</html>`;

  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
};

const parsePayload = async (request: Request): Promise<Payload | null> => {
  const contentType = request.headers.get("content-type") ?? "";

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    const formData = await request.formData().catch(() => null);
    return formData ? Object.fromEntries(formData.entries()) : null;
  }

  const body = await request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body)
    ? (body as Payload)
    : null;
};

const processContact = async (
  request: Request,
  env: Env,
  body: Payload,
): Promise<ContactResult> => {
  // Honeypot: bots fill this field, humans never see it.
  if (readString(body, "website", 200)) {
    return { ok: true };
  }

  const name = readString(body, "name", 120);
  const company = readString(body, "company", 160);
  const email = readString(body, "email", 200);
  const phone = readString(body, "phone", 60);
  const message = readString(body, "message", 4000);
  const lang: Lang = readString(body, "lang", 2) === "en" ? "en" : "es";

  if (!name || name.length < 2) {
    return { ok: false, error: "invalid_name" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "invalid_email" };
  }

  if (message.length < 10) {
    return { ok: false, error: "invalid_message" };
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = readString(body, "cf-turnstile-response", 4000);
    if (!token) {
      return { ok: false, error: "captcha_required" };
    }

    const verification = new FormData();
    verification.append("secret", env.TURNSTILE_SECRET_KEY);
    verification.append("response", token);
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) verification.append("remoteip", ip);

    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: verification,
        signal: AbortSignal.timeout(8000),
      },
    ).catch(() => null);

    const verifyResult = verifyResponse
      ? ((await verifyResponse.json().catch(() => null)) as {
          success?: boolean;
        } | null)
      : null;

    if (!verifyResult?.success) {
      return { ok: false, error: "captcha_failed" };
    }
  }

  if (!env.RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY is not configured");
    return { ok: false, error: "email_not_configured" };
  }

  const safeName = headerSafe(name);
  const safeCompany = headerSafe(company);
  const subject =
    lang === "en"
      ? `Website inquiry — ${safeName}${safeCompany ? ` (${safeCompany})` : ""}`
      : `Contacto web — ${safeName}${safeCompany ? ` (${safeCompany})` : ""}`;

  const text = [
    `Nombre / Name: ${safeName}`,
    `Empresa / Company: ${safeCompany || "—"}`,
    `Email: ${email}`,
    `Teléfono / Phone: ${phone || "—"}`,
    `Idioma / Language: ${lang}`,
    "",
    "Mensaje / Message:",
    message,
  ].join("\n");

  const rows = [
    ["Nombre / Name", safeName],
    ["Empresa / Company", safeCompany || "—"],
    ["Email", email],
    ["Teléfono / Phone", phone || "—"],
    ["Idioma / Language", lang],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#52677a">${escapeHtml(
          label,
        )}</td><td style="padding:4px 0;color:#0a2540"><strong>${escapeHtml(
          value,
        )}</strong></td></tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;color:#0a2540">
      <h2 style="margin:0 0 16px">${
        lang === "en"
          ? "New website inquiry"
          : "Nueva consulta desde el sitio web"
      }</h2>
      <table style="border-collapse:collapse;font-size:14px">${rows}</table>
      <hr style="border:none;border-top:1px solid #d9f0fa;margin:24px 0" />
      <p style="white-space:pre-line;line-height:1.6;font-size:15px">${escapeHtml(
        message,
      )}</p>
    </div>
  `;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        env.CONTACT_FROM || "Marlexing Web <web@notifications.marlexing.com>",
      to: [env.CONTACT_TO || "info@marlexing.com"],
      reply_to: email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  if (!resendResponse?.ok) {
    const details = await resendResponse?.text().catch(() => "");
    console.error(
      "contact: Resend request failed",
      resendResponse?.status,
      details,
    );
    return { ok: false, error: "send_failed" };
  }

  return { ok: true };
};

export async function onRequestPost(context: Context): Promise<Response> {
  const { request, env } = context;
  const contentType = request.headers.get("content-type") ?? "";
  const isForm =
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data");
  const body = await parsePayload(request);

  if (!body) {
    return isForm
      ? htmlPage("es", copy.es.errorTitle, copy.es.errors.invalid_payload, 400)
      : json({ error: "invalid_payload" }, 400);
  }

  const lang: Lang = readString(body, "lang", 2) === "en" ? "en" : "es";
  const result = await processContact(request, env, body);
  const status =
    result.status ?? (result.ok ? 200 : statusForError(result.error ?? ""));

  if (!isForm) {
    return result.ok
      ? json({ ok: true }, status)
      : json({ error: result.error ?? "send_failed" }, status);
  }

  if (result.ok) {
    return htmlPage(
      lang,
      copy[lang].successTitle,
      copy[lang].successMessage,
      200,
    );
  }

  const errorKey = (result.error ??
    "send_failed") as keyof typeof copy.es.errors;
  const message = copy[lang].errors[errorKey] ?? copy[lang].errors.send_failed;
  return htmlPage(lang, copy[lang].errorTitle, message, status);
}
