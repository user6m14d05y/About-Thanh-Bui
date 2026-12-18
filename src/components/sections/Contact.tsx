import { useRef, useState, type FormEvent } from "react";
import SocialIcon from "@/components/icons/SocialIcon";
import { EMAIL, socials } from "@/data/profile";
import { useI18n } from "@/i18n";

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ) : (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="m-arrow"
    >
      <path d="M3.25 8h9.5M8.75 4l4 4-4 4" />
    </svg>
  );
}

export default function Contact() {
  const { t, locale } = useI18n();
  const [topicIdx, setTopicIdx] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!name.trim()) next.name = t.contact.errors.nameRequired;
    if (!EMAIL_RE.test(email.trim())) next.email = t.contact.errors.emailInvalid;
    if (!message.trim()) next.message = t.contact.errors.messageRequired;
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(false);
    const next = validate();
    setErrors(next);

    if (next.name) {
      nameRef.current?.focus();
      return;
    }
    if (next.email) {
      emailRef.current?.focus();
      return;
    }
    if (next.message) {
      messageRef.current?.focus();
      return;
    }

    const topic = t.contact.topics[topicIdx] ?? t.contact.topics[0];
    const finalSubject = subject.trim()
      ? `[${topic}] ${subject.trim()}`
      : `[${topic}] ${t.contact.defaultSubject}`;
    const bodyLines = [
      `${t.contact.mailBodyName}: ${name.trim()}`,
      `${t.contact.mailBodyEmail}: ${email.trim()}`,
      "",
      message.trim(),
    ];
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      EMAIL,
    )}&su=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 5 cols: Direct Email, Copy Action, CV PDF & Social Channels */}
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span>05</span>
            <span aria-hidden="true">·</span>
            <span>{locale === "vi" ? "LIÊN HỆ TRỰC TIẾP" : "DIRECT CONTACT"}</span>
          </div>

          <h2 className="h2-runon mt-3">
            {t.contact.heading} <span className="muted">{t.contact.headingMuted}</span>
          </h2>

          <p className="mt-5 text-[15.5px] leading-[1.6] text-[var(--ink-2)]">
            {t.contact.locationLine}
          </p>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <span className="block font-mono text-[11.5px] uppercase tracking-[0.04em] text-[var(--muted)]">
              {t.contact.directEmailLabel}
            </span>
            <a
              href={`mailto:${EMAIL}`}
              translate="no"
              className="mt-1.5 inline-block font-display text-[clamp(1.45rem,2.3vw,2.05rem)] font-medium tracking-[-0.03em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              {EMAIL}
            </a>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={handleCopyEmail} className="btn-tonal">
                <CopyIcon copied={copied} />
                <span aria-live="polite">
                  {copied ? t.contact.copiedEmailLabel : t.contact.copyEmailBtn}
                </span>
              </button>

              <a href={t.cv.href} download={t.cv.filename} className="btn-tonal">
                <DownloadIcon />
                <span>{t.cv.shortLabel} (PDF)</span>
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <ul aria-label={t.contact.socialsAria} className="flex flex-wrap items-center gap-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name} ${t.contact.opensNewTab}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--card)] px-3.5 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--bg-elev)]"
                  >
                    <SocialIcon name={s.name} size={15} />
                    <span>{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 7 cols: Accessible Inline-Validated Message Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8"
          >
            {errorCount > 0 ? (
              <div
                role="alert"
                className="mb-5 rounded-[10px] border border-[var(--danger)] bg-[var(--danger-soft)] px-4 py-3 text-[14px] font-medium text-[var(--danger)]"
              >
                {t.contact.errors.summary(errorCount)}
              </div>
            ) : null}

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 block text-[13.5px] font-medium text-[var(--ink)]">
                {t.contact.topicLegend}
              </legend>
              <div className="seg">
                {t.contact.topics.map((topic, idx) => (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={topicIdx === idx}
                    onClick={() => setTopicIdx(idx)}
                    className="seg__btn"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]"
                >
                  {t.contact.nameLabel} <span className="text-[var(--danger)]">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder={t.contact.namePlaceholder}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="field"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-[13px] font-medium text-[var(--danger)]"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]"
                >
                  {t.contact.emailLabel} <span className="text-[var(--danger)]">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder={t.contact.emailPlaceholder}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className="field"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-[13px] font-medium text-[var(--danger)]"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]"
              >
                {t.contact.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.contact.subjectPlaceholder}
                className="field"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]"
              >
                {t.contact.messageLabel} <span className="text-[var(--danger)]">*</span>
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder={t.contact.messagePlaceholder}
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="field resize-y"
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-[13px] font-medium text-[var(--danger)]"
                >
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button type="submit" className="btn-ink">
                  <span>{t.contact.submitBtn}</span>
                  <ArrowRightIcon />
                </button>
                <a href={`mailto:${EMAIL}`} className="btn-tonal">
                  {t.contact.mailtoFallbackBtn}
                </a>
              </div>

              <span className="text-[13px] text-[var(--muted)]">{t.contact.replyTimeNote}</span>
            </div>

            {sent ? (
              <p
                role="status"
                className="mt-4 rounded-[10px] border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--accent)]"
              >
                {t.contact.statusSent}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
