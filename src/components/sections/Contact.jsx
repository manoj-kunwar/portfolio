import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/BrandIcons.jsx";
import { profile, socialLinks } from "../../data/profile.js";
import {
  CONTACT_LIMITS,
  buildContactMailto,
  buildWhatsAppUrl,
  composeMessageText,
  validateContact,
} from "../../lib/contact.js";
import { copyText } from "../../lib/scroll.js";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "", website: "" };

function SocialIcon({ icon }) {
  if (icon === "github") return <GithubIcon className="h-4 w-4" />;
  if (icon === "linkedin") return <LinkedinIcon className="h-4 w-4" />;
  if (icon === "whatsapp") return <WhatsappIcon className="h-4 w-4" />;
  return <Code2 className="h-4 w-4" aria-hidden="true" />;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState("");
  const timerRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const flashCopied = (key) => {
    setCopied(key);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(""), 2200);
  };

  const focusFirstError = (nextErrors) => {
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) document.getElementById(`contact-${firstError}`)?.focus();
    return Boolean(firstError);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validateContact(form);
    setErrors(nextErrors);
    if (focusFirstError(nextErrors)) return;

    setStatus("sending");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!mountedRef.current) return;

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.error ||
            "Your message couldn't be sent right now. Please try WhatsApp or email Manoj directly."
        );
        setStatus("error");
        return;
      }

      setResult({
        name: form.name.trim(),
        email: form.email.trim(),
        provider: data.provider || "email",
      });
      setStatus("sent");
    } catch {
      if (!mountedRef.current) return;
      setServerError(
        "Couldn't reach the contact service. Check your connection, or send your message on WhatsApp or by email instead."
      );
      setStatus("error");
    }
  };

  const handleWhatsAppClick = (event) => {
    if (status === "sending") {
      event.preventDefault();
      return;
    }
    const nextErrors = validateContact(form);
    setErrors(nextErrors);
    if (focusFirstError(nextErrors)) event.preventDefault();
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setResult(null);
    setServerError("");
    setStatus("idle");
    setCopied("");
    window.setTimeout(() => {
      document.getElementById("contact-name")?.focus();
    }, 0);
  };

  const handleCopyEmail = async () => {
    const ok = await copyText(profile.email);
    if (ok) flashCopied("email");
  };

  const handleCopyDraft = async () => {
    const ok = await copyText(composeMessageText(form));
    if (ok) flashCopied("draft");
  };

  const whatsappHref = buildWhatsAppUrl(form);
  const mailtoHref = buildContactMailto(form);
  const sending = status === "sending";

  return (
    <section id="contact" className="relative pb-16 sm:pb-20 lg:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-5 py-10 text-paper sm:rounded-[40px] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            {/* Ambient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/30 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="dark-grid pointer-events-none absolute right-8 top-8 hidden h-36 w-36 opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent)] lg:block"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Invitation */}
              <div className="flex flex-col lg:col-span-6">
                <p className="eyebrow !text-paper/55">
                  <span className="text-accent">06</span>
                  <span className="h-px w-6 bg-current opacity-40" aria-hidden="true" />
                  Contact
                </p>
                <h2 className="mt-4 text-[2.3rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.45rem]">
                  Have a role or an idea?{" "}
                  <span className="block sm:inline">
                    Let&apos;s make it{" "}
                    <em className="font-serif font-normal italic tracking-[-0.02em] text-accent">
                      real.
                    </em>
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-paper/65">
                  I&apos;m open to SDE and full-stack internships or new-grad roles starting
                  in 2027 — and always happy to discuss a good product problem. Send a
                  message here or reach me on WhatsApp.
                </p>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-[54px] min-w-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 text-[14.5px] font-semibold text-paper transition-colors duration-300 hover:bg-white/[0.1] sm:px-5"
                  >
                    <Mail className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-[54px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-sm font-bold text-ink transition duration-300 hover:bg-accent-light active:scale-[0.97]"
                  >
                    {copied === "email" ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    {copied === "email" ? "Copied!" : "Copy email"}
                  </button>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper/55">
                    Elsewhere
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {socialLinks.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13px] font-semibold text-paper/85 transition duration-300 hover:border-white/35 hover:bg-white/5 hover:text-paper"
                        >
                          <SocialIcon icon={social.icon} />
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-paper/50">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Replies within a day
                  </span>
                </div>
              </div>

              {/* Form card */}
              <div className="lg:col-span-6">
                <div className="rounded-[28px] bg-surface p-5 text-ink shadow-lift sm:p-7 lg:p-8">
                  {status === "sent" && result ? (
                    <div role="status" aria-live="polite" className="flex h-full flex-col">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">
                        Message sent.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        Thanks, <span className="font-semibold text-ink">{result.name}</span>.
                        Your message is on its way to Manoj&apos;s inbox — he&apos;ll reply
                        to <span className="font-semibold text-ink">{result.email}</span>{" "}
                        within a day.
                      </p>
                      <div className="mt-5 rounded-2xl border border-line bg-paper/70 p-4 text-[12.5px] leading-relaxed text-muted">
                        <p className="font-semibold text-ink">What happens next</p>
                        <p className="mt-1">
                          Manoj receives your name, email, subject and message. Nothing is
                          stored on this website. If you&apos;d like a faster reply, send
                          the same note on WhatsApp.
                        </p>
                      </div>
                      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/45 bg-[#F0FDF4] px-5 text-sm font-semibold text-[#166534] transition duration-300 hover:border-[#25D366]/70 hover:bg-[#DCFCE7] sm:flex-1"
                        >
                          <WhatsappIcon className="h-[17px] w-[17px]" />
                          Also send on WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="btn-light h-[50px] w-full px-5 text-sm sm:flex-1"
                        >
                          Send another message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold tracking-[-0.02em]">
                          Send a message
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                          No spam, ever
                        </span>
                      </div>

                      {/* Honeypot — hidden from people and assistive tech; the API ignores spam if it is filled */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="contact-website">Leave this field empty</label>
                        <input
                          id="contact-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={handleChange}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-[12.5px] font-semibold text-ink/80"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.name}
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange}
                          aria-invalid={errors.name ? "true" : undefined}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          className={`field ${errors.name ? "!border-red-500/70 !bg-red-50/40" : ""}`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-[12.5px] font-medium text-red-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-[12.5px] font-semibold text-ink/80"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          maxLength={CONTACT_LIMITS.email}
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={handleChange}
                          aria-invalid={errors.email ? "true" : undefined}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          className={`field ${errors.email ? "!border-red-500/70 !bg-red-50/40" : ""}`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-[12.5px] font-medium text-red-700"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-1.5 block text-[12.5px] font-semibold text-ink/80"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          autoComplete="off"
                          maxLength={CONTACT_LIMITS.subject}
                          placeholder="Role, project or question"
                          value={form.subject}
                          onChange={handleChange}
                          aria-invalid={errors.subject ? "true" : undefined}
                          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                          className={`field ${errors.subject ? "!border-red-500/70 !bg-red-50/40" : ""}`}
                        />
                        {errors.subject && (
                          <p
                            id="contact-subject-error"
                            role="alert"
                            className="mt-1.5 text-[12.5px] font-medium text-red-700"
                          >
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-[12.5px] font-semibold text-ink/80"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          maxLength={CONTACT_LIMITS.message}
                          placeholder="Tell me about the role, project or idea…"
                          value={form.message}
                          onChange={handleChange}
                          aria-invalid={errors.message ? "true" : undefined}
                          aria-describedby={errors.message ? "contact-message-error" : undefined}
                          className={`field resize-none ${errors.message ? "!border-red-500/70 !bg-red-50/40" : ""}`}
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="mt-1.5 text-[12.5px] font-medium text-red-700"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {status === "error" && serverError && (
                        <div
                          role="alert"
                          className="rounded-2xl border border-red-200 bg-red-50 p-4"
                        >
                          <div className="flex items-start gap-2.5">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-bold text-red-800">
                                Message not sent yet
                              </p>
                              <p className="mt-1 text-[12.5px] leading-relaxed text-red-700">
                                {serverError}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <a
                                  href={whatsappHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={handleWhatsAppClick}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#166534] px-3.5 text-[12px] font-semibold text-white transition hover:bg-[#14532D]"
                                >
                                  <WhatsappIcon className="h-3.5 w-3.5" />
                                  Try WhatsApp
                                </a>
                                <a
                                  href={mailtoHref}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-red-300 bg-white px-3.5 text-[12px] font-semibold text-red-800 transition hover:bg-red-100"
                                >
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  Open in email app
                                </a>
                                <button
                                  type="button"
                                  onClick={handleCopyDraft}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-red-300 bg-white px-3.5 text-[12px] font-semibold text-red-800 transition hover:bg-red-100"
                                >
                                  {copied === "draft" ? (
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  {copied === "draft" ? "Copied" : "Copy message"}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={sending}
                        className="btn-dark group h-[52px] w-full disabled:cursor-wait"
                      >
                        {sending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send email
                            <Send
                              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleWhatsAppClick}
                        className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/45 bg-[#F0FDF4] px-5 text-[15px] font-semibold text-[#166534] transition duration-300 hover:border-[#25D366]/70 hover:bg-[#DCFCE7] active:scale-[0.98]"
                      >
                        <WhatsappIcon className="h-[18px] w-[18px]" />
                        Send on WhatsApp
                      </a>
                      <p className="text-center text-[11.5px] leading-relaxed text-faint">
                        Email goes straight to Manoj&apos;s inbox. If delivery isn&apos;t
                        available, you&apos;ll get WhatsApp and email-app fallbacks. WhatsApp
                        opens your chat with the message pre-filled, ready to send. Nothing
                        is stored on this site.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
