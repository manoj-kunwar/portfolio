import { CONTACT_LIMITS, composeMessageText } from "../src/lib/contact.js";
import { escapeHtml, singleLine } from "./http.js";

export class EmailError extends Error {
  constructor(message, { status = 502, code = "EMAIL_SEND_FAILED", publicMessage = message } = {}) {
    super(message);
    this.name = "EmailError";
    this.status = status;
    this.code = code;
    this.publicMessage = publicMessage;
  }
}

export function resolveProvider(env = process.env) {
  const wanted = String(env.CONTACT_PROVIDER || "").trim().toLowerCase();
  const available = {
    resend: Boolean(env.RESEND_API_KEY),
    web3forms: Boolean(env.WEB3FORMS_ACCESS_KEY),
    formspree: Boolean(env.FORMSPREE_FORM_ID),
    formsubmit: true,
  };

  if (wanted) {
    if (!(wanted in available)) {
      throw new EmailError(`Unknown CONTACT_PROVIDER "${wanted}".`, {
        status: 500,
        code: "EMAIL_NOT_CONFIGURED",
        publicMessage: "Email delivery is not configured yet.",
      });
    }
    if (!available[wanted]) {
      throw new EmailError(`CONTACT_PROVIDER is "${wanted}" but its credentials are missing.`, {
        status: 500,
        code: "EMAIL_NOT_CONFIGURED",
        publicMessage: "Email delivery is not configured yet.",
      });
    }
    return wanted;
  }

  if (available.resend) return "resend";
  if (available.web3forms) return "web3forms";
  if (available.formspree) return "formspree";
  return "formsubmit";
}

function buildEmailHtml(form, subject) {
  const lines = composeMessageText(form).split("\n").map(escapeHtml);
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;line-height:1.6;color:#12110f">
<h2 style="margin:0 0 16px">New portfolio inquiry</h2>
<p style="margin:0 0 12px"><strong>${escapeHtml(subject)}</strong></p>
<p style="margin:0 0 20px;white-space:pre-line">${lines.join("<br>")}</p>
<p style="margin:24px 0 0;font-size:12px;color:#676259">Sent from the contact form at portfolio-three-ashen-84.vercel.app. Reply directly to this email to answer ${escapeHtml(form.name)} at ${escapeHtml(form.email)}.</p>
</body></html>`;
}

async function parseJsonResponse(response) {
  const raw = await response.text();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return { raw: raw.slice(0, 300) };
  }
}

async function sendViaResend(form, env, fetchImpl) {
  const to = env.CONTACT_TO_EMAIL || "manojkunwar626@gmail.com";
  const from = env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const subject = `Portfolio inquiry from ${singleLine(form.name)}: ${singleLine(form.subject)}`;
  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: form.email.trim(),
      subject,
      text: composeMessageText(form),
      html: buildEmailHtml(form, subject),
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await parseJsonResponse(response);
  if (!response.ok || !data.id) {
    throw new EmailError(`Resend rejected the message (${response.status}): ${data.message || "unknown error"}`);
  }
  return { provider: "resend", id: data.id };
}

async function sendViaFormSubmit(form, env, fetchImpl) {
  const to = env.CONTACT_TO_EMAIL || "manojkunwar626@gmail.com";
  const subject = `Portfolio inquiry from ${singleLine(form.name)}: ${singleLine(form.subject)}`;
  const response = await fetchImpl(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: singleLine(form.name),
      email: form.email.trim(),
      subject: singleLine(form.subject),
      message: form.message.trim(),
      _subject: subject,
      _replyto: form.email.trim(),
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await parseJsonResponse(response);
  const message = String(data.message || data.raw || "").trim();
  const success = data.success === true || data.success === "true" || data.success === "True";

  if (success) return { provider: "formsubmit" };

  if (/activat/i.test(message)) {
    throw new EmailError("FormSubmit form is awaiting owner activation.", {
      status: 503,
      code: "EMAIL_ACTIVATION_PENDING",
      publicMessage:
        "Email delivery is waiting for a one-time activation link. Please use WhatsApp or email Manoj directly — or ask Manoj to click the FormSubmit activation email.",
    });
  }

  throw new EmailError(
    `FormSubmit rejected the message (${response.status}): ${message || "unknown error"}`
  );
}

async function sendViaWeb3Forms(form, env, fetchImpl) {
  const response = await fetchImpl("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: env.WEB3FORMS_ACCESS_KEY,
      subject: `Portfolio inquiry from ${singleLine(form.name)}: ${singleLine(form.subject)}`,
      from_name: singleLine(form.name),
      email: form.email.trim(),
      replyto: form.email.trim(),
      message: form.message.trim(),
      botcheck: "",
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await parseJsonResponse(response);
  if (!response.ok || data.success !== true) {
    throw new EmailError(`Web3Forms rejected the message: ${data.message || "unknown error"}`);
  }
  return { provider: "web3forms" };
}

async function sendViaFormspree(form, env, fetchImpl) {
  const response = await fetchImpl(
    `https://formspree.io/f/${encodeURIComponent(env.FORMSPREE_FORM_ID)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: singleLine(form.name),
        email: form.email.trim(),
        _replyto: form.email.trim(),
        _subject: `Portfolio inquiry from ${singleLine(form.name)}: ${singleLine(form.subject)}`,
        subject: singleLine(form.subject),
        message: form.message.trim(),
      }),
      signal: AbortSignal.timeout(15000),
    }
  );
  const data = await parseJsonResponse(response);
  if (!response.ok || (Array.isArray(data.errors) && data.errors.length > 0)) {
    throw new EmailError(
      `Formspree rejected the message (${response.status}): ${
        data.error || data.errors?.[0]?.message || "unknown error"
      }`
    );
  }
  return { provider: "formspree" };
}

/** Sends a contact-form message using the configured provider. */
export async function sendContactEmail(form, { env = process.env, fetchImpl = fetch } = {}) {
  // Hard server-side guard: never relay oversized payloads even if a caller bypasses UI validation.
  for (const key of ["name", "subject", "message"]) {
    if (String(form[key] || "").length > CONTACT_LIMITS[key]) {
      throw new EmailError(`${key} exceeds the allowed length.`, {
        status: 400,
        code: "VALIDATION_ERROR",
        publicMessage: "Please shorten your message and try again.",
      });
    }
  }

  const provider = resolveProvider(env);
  switch (provider) {
    case "resend":
      return sendViaResend(form, env, fetchImpl);
    case "web3forms":
      return sendViaWeb3Forms(form, env, fetchImpl);
    case "formspree":
      return sendViaFormspree(form, env, fetchImpl);
    default:
      return sendViaFormSubmit(form, env, fetchImpl);
  }
}
