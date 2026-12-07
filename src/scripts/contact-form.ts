const FIELD_NAMES = ["name", "email", "message"] as const;

type FieldName = (typeof FIELD_NAMES)[number];

interface ContactResponse {
  error?: string;
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;

  const submit = form.querySelector<HTMLButtonElement>("[data-submit]");
  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const defaultSubmitHtml = submit?.innerHTML ?? "";
  let submitting = false;

  const messages = {
    name: form.dataset.errorName ?? "",
    email: form.dataset.errorEmail ?? "",
    message: form.dataset.errorMessage ?? "",
    captcha: form.dataset.errorCaptcha ?? "",
    network: form.dataset.errorNetwork ?? "",
    config: form.dataset.errorConfig ?? "",
  };

  const getField = (name: FieldName) =>
    form.elements.namedItem(name) as
      HTMLInputElement | HTMLTextAreaElement | null;

  const getFieldError = (name: FieldName) =>
    form.querySelector<HTMLElement>(`[data-field-error="${name}"]`);

  const clearField = (name: FieldName) => {
    getField(name)?.removeAttribute("aria-invalid");
    const error = getFieldError(name);
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  };

  const setFieldError = (name: FieldName, message: string) => {
    getField(name)?.setAttribute("aria-invalid", "true");
    const error = getFieldError(name);
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  };

  const setStatus = (
    message: string,
    tone: "neutral" | "success" | "error" = "neutral",
  ) => {
    if (!status) return;

    status.textContent = message;
    status.classList.remove(
      "text-brand-700",
      "text-emerald-700",
      "text-red-700",
    );
    status.classList.add(
      tone === "success"
        ? "text-emerald-700"
        : tone === "error"
          ? "text-red-700"
          : "text-brand-700",
    );
  };

  const resetTurnstile = () => {
    (
      window as unknown as { turnstile?: { reset: () => void } }
    ).turnstile?.reset();
  };

  const setBusy = (busy: boolean) => {
    form.setAttribute("aria-busy", String(busy));

    if (!submit) return;

    submit.disabled = busy;
    submit.classList.toggle("opacity-70", busy);

    if (busy) {
      submit.textContent = form.dataset.sending ?? "";
    } else {
      submit.innerHTML = defaultSubmitHtml;
    }
  };

  const focusFirstInvalid = () => {
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  };

  const clearErrors = () => {
    FIELD_NAMES.forEach(clearField);
    setStatus("");
  };

  form.addEventListener("input", (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (FIELD_NAMES.includes(target.name as FieldName)) {
      clearField(target.name as FieldName);
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitting || !form.reportValidity()) return;

    clearErrors();
    submitting = true;
    setBusy(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
        signal: controller.signal,
      });

      const result = (await response
        .json()
        .catch(() => null)) as ContactResponse | null;

      if (!response.ok) {
        const code = result?.error ?? "send_failed";

        if (code === "invalid_name") {
          setFieldError("name", messages.name);
          setStatus(messages.name, "error");
        } else if (code === "invalid_email") {
          setFieldError("email", messages.email);
          setStatus(messages.email, "error");
        } else if (code === "invalid_message") {
          setFieldError("message", messages.message);
          setStatus(messages.message, "error");
        } else if (code === "captcha_required" || code === "captcha_failed") {
          setStatus(messages.captcha, "error");
          resetTurnstile();
        } else if (code === "email_not_configured") {
          setStatus(messages.config, "error");
        } else {
          setStatus(messages.network, "error");
        }

        focusFirstInvalid();
        return;
      }

      form.reset();
      resetTurnstile();
      setStatus(form.dataset.success ?? "", "success");
    } catch {
      setStatus(messages.network, "error");
    } finally {
      window.clearTimeout(timeout);
      submitting = false;
      setBusy(false);
    }
  });
}
