const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates the contact form and returns a map of field -> message. */
export function validateContact({ name = "", email = "", subject = "", message = "" }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }
  if (message.trim().length < 10) {
    errors.message = "Tell me a little more (at least 10 characters).";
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
  { name, email, subject, message },
  to = "manojkunwar626@gmail.com"
) {
  const mailSubject = `Portfolio inquiry from ${name.trim()}: ${subject.trim()}`;
  const body = composeMessageText({ name, email, subject, message });
  return `mailto:${to}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
}
