const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 160,
  message: 5000,
};

/** Validates the contact form and returns a map of field -> message. */
export function validateContact({ name = "", email = "", subject = "", message = "" }) {
  const errors = {};
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();

  if (cleanName.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (cleanName.length > CONTACT_LIMITS.name) {
    errors.name = `Please keep your name under ${CONTACT_LIMITS.name} characters.`;
  }

  if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = "Please enter a valid email address.";
  } else if (cleanEmail.length > CONTACT_LIMITS.email) {
    errors.email = "That email address is too long.";
  }

  if (cleanSubject.length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  } else if (cleanSubject.length > CONTACT_LIMITS.subject) {
    errors.subject = `Please keep the subject under ${CONTACT_LIMITS.subject} characters.`;
  }

  if (cleanMessage.length < 10) {
    errors.message = "Tell me a little more (at least 10 characters).";
  } else if (cleanMessage.length > CONTACT_LIMITS.message) {
    errors.message = `Please keep the message under ${CONTACT_LIMITS.message} characters.`;
  }

  return errors;
}

/** Plain-text version of the message, used for previewing and copying. */
export function composeMessageText({ name, email, subject, message }) {
  return [
    `Subject: ${subject.trim()}`,
    "",
    "Hi Manoj,",
    "",
    message.trim(),
    "",
    `— ${name.trim()}`,
    email.trim(),
  ].join("\n");
}

/** Builds a mailto: link with a prefilled subject and body. */
export function buildContactMailto(
  { name = "", email = "", subject = "", message = "" },
  to = "manojkunwar626@gmail.com"
) {
  const mailSubject = `Portfolio inquiry from ${name.trim()}: ${subject.trim()}`;
  const body = composeMessageText({ name, email, subject, message });
  return `mailto:${to}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
}

/** Builds a wa.me link with the composed message ready to send in WhatsApp. */
export function buildWhatsAppUrl(
  { name = "", email = "", subject = "", message = "" },
  phone = "916355499709"
) {
  const text = composeMessageText({ name, email, subject, message });
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
