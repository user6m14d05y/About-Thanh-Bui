import { useRef, useState } from "react";
import SocialIcon from "@/components/icons/SocialIcon";
import { EMAIL, socials } from "@/data/profile";
import { useI18n } from "@/i18n";

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [topicIdx, setTopicIdx] = useState<number | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (key === "subject") setTopicIdx(null);
      const val = e.target.value;
      setForm((f) => ({ ...f, [key]: val }));
      if (key in errors) {
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      }
    };

  const activeSubject =
    topicIdx !== null ? (t.contact.topics[topicIdx] ?? form.subject) : form.subject;

  function onSelectTopic(index: number) {
    if (topicIdx === index) {
      setTopicIdx(null);
      setForm((f) => ({ ...f, subject: "" }));
    } else {
      setTopicIdx(index);
      setForm((f) => ({ ...f, subject: t.contact.topics[index] }));
    }
  }

  async function onCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = t.contact.errors.nameRequired;
    if (!EMAIL_RE.test(form.email.trim())) next.email = t.contact.errors.emailInvalid;
    if (!form.message.trim()) next.message = t.contact.errors.messageRequired;
    return next;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const keys = Object.keys(nextErrors) as (keyof FormErrors)[];
    if (keys.length > 0) {
      setSent(false);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    const body = `${t.contact.mailBodyName}: ${form.name.trim()}\n${t.contact.mailBodyEmail}: ${form.email.trim()}\n\n${form.message.trim()}`;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(
      activeSubject.trim() || t.contact.defaultSubject,
    )}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const labelCls = "mb-1.5 block text-[14px] font-semibold text-[var(--ink)]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section section-alt">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="section-title">
            {t.contact.title}
          </h2>
          <p className="lead mt-5">{t.contact.lead}</p>

          <div className="panel mt-7 p-5 sm:p-6">
            <p className="text-[13px] font-medium text-[var(--ink-2)]">
              {t.contact.directEmailLabel}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="font-display link mt-1 inline-block break-all text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold"
              translate="no"
            >
              {EMAIL}
            </a>
            <p className="mt-2 text-[14.5px] text-[var(--ink-2)]">{t.contact.locationLine}</p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onCopyEmail}
                className="btn btn-outline min-h-[44px] px-3.5 text-[14px]"
              >
                <span>{copied ? t.contact.copiedEmailLabel : t.contact.copyEmailBtn}</span>
              </button>
              <a
                href={t.cv.href}
                download={t.cv.filename}
                className="btn btn-outline min-h-[44px] px-3.5 text-[14px]"
              >
                <span>{t.cv.downloadCta}</span>
              </a>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.contact.socialsAria}>
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon name={s.name} />
                  <span translate="no">{s.name}</span>
                  <span className="sr-only">{t.contact.opensNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="panel grid content-start gap-5 p-5 sm:p-8 lg:col-span-7"
        >
          <fieldset className="m-0 border-0 p-0">
            <legend className={labelCls}>{t.contact.topicLegend}</legend>
            <div className="mt-1 flex flex-wrap gap-2">
              {t.contact.topics.map((topic, idx) => {
                const on = topicIdx === idx || (topicIdx === null && form.subject === topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onSelectTopic(idx)}
                    className="inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border px-3.5 text-[14px] font-medium transition-colors"
                    style={{
                      background: on ? "var(--accent)" : "var(--bg)",
                      color: on ? "var(--on-accent)" : "var(--ink)",
                      borderColor: on ? "var(--accent)" : "var(--line)",
                    }}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="f-name" className={labelCls}>
                {t.contact.nameLabel}
              </label>
              <input
                ref={nameRef}
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={set("name")}
                placeholder={t.contact.namePlaceholder}
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "f-name-err" : undefined}
                className="field"
              />
              {errors.name ? (
                <p
                  id="f-name-err"
                  className="mt-1.5 text-[13.5px] font-medium text-[var(--danger)]"
                >
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="f-email" className={labelCls}>
                {t.contact.emailLabel}
              </label>
              <input
                ref={emailRef}
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                value={form.email}
                onChange={set("email")}
                placeholder={t.contact.emailPlaceholder}
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "f-email-err" : undefined}
                className="field"
              />
              {errors.email ? (
                <p
                  id="f-email-err"
                  className="mt-1.5 text-[13.5px] font-medium text-[var(--danger)]"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="f-subject" className={labelCls}>
              {t.contact.subjectLabel}
            </label>
            <input
              id="f-subject"
              name="subject"
              type="text"
              autoComplete="off"
              value={activeSubject}
              onChange={set("subject")}
              placeholder={t.contact.subjectPlaceholder}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="f-message" className={labelCls}>
              {t.contact.messageLabel}
            </label>
            <textarea
              ref={messageRef}
              id="f-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={set("message")}
              placeholder={t.contact.messagePlaceholder}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "f-message-err" : undefined}
              className="field resize-y"
            />
            {errors.message ? (
              <p
                id="f-message-err"
                className="mt-1.5 text-[13.5px] font-medium text-[var(--danger)]"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="submit" className="btn btn-primary w-full sm:w-auto sm:min-w-[200px]">
              {t.contact.submitBtn}
            </button>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                activeSubject.trim() || t.contact.defaultSubject,
              )}`}
              className="btn btn-outline w-full sm:w-auto"
            >
              {t.contact.mailtoFallbackBtn}
            </a>
          </div>

          <p className="text-[13.5px] text-[var(--ink-2)]">{t.contact.replyTimeNote}</p>

          <p
            role="status"
            aria-live="polite"
            className={`text-[14.5px] font-medium ${
              errorCount > 0 ? "text-[var(--danger)]" : "text-[var(--accent)]"
            }`}
          >
            {errorCount > 0
              ? t.contact.errors.summary(errorCount)
              : sent
                ? t.contact.statusSent
                : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
