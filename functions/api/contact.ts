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

export async function onRequestPost(context: Context): Promise<Response> {
  const { request, env } = context;

  let body: Payload | null = null;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  if (!body || typeof body !== "object") {
    return json({ error: "invalid_payload" }, 400);
  }

  // Honeypot: bots fill this field, humans never see it.
  if (readString(body, "website", 200)) {
    return json({ ok: true });
  }

  const name = readString(body, "name", 120);
  const company = readString(body, "company", 160);
  const email = readString(body, "email", 200);
  const phone = readString(body, "phone", 60);
  const message = readString(body, "message", 4000);
  const lang = readString(body, "lang", 2) === "en" ? "en" : "es";

  if (!name || name.length < 2) {
    return json({ error: "invalid_name" }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "invalid_email" }, 400);
  }

  if (message.length < 10) {
    return json({ error: "invalid_message" }, 400);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = readString(body, "cf-turnstile-response", 4000);
    if (!token) {
      return json({ error: "captcha_required" }, 400);
    }

    const verification = new FormData();
    verification.append("secret", env.TURNSTILE_SECRET_KEY);
    verification.append("response", token);
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) verification.append("remoteip", ip);

    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: verification },
    ).catch(() => null);

    const verifyResult = verifyResponse
      ? ((await verifyResponse.json().catch(() => null)) as {
          success?: boolean;
        } | null)
      : null;

    if (!verifyResult?.success) {
      return json({ error: "captcha_failed" }, 400);
    }
  }

  if (!env.RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY is not configured");
    return json({ error: "email_not_configured" }, 503);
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
        lang === "en" ? "New website inquiry" : "Nueva consulta desde el sitio web"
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
      from: env.CONTACT_FROM || "Marlexing Web <web@notifications.marlexing.com>",
      to: [env.CONTACT_TO || "info@marlexing.com"],
      reply_to: email,
      subject,
      text,
      html,
    }),
  }).catch(() => null);

  if (!resendResponse?.ok) {
    const details = await resendResponse?.text().catch(() => "");
    console.error("contact: Resend request failed", resendResponse?.status, details);
    return json({ error: "send_failed" }, 502);
  }

  return json({ ok: true });
}
