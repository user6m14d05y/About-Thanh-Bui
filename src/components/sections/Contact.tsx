import { useState } from "react";
import SocialIcon from "@/components/icons/SocialIcon";
import { EMAIL, socials } from "@/data/profile";
import { useI18n } from "@/i18n";

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [topicIdx, setTopicIdx] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (key === "subject") setTopicIdx(null);
      setForm((f) => ({ ...f, [key]: e.target.value }));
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

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `${t.contact.mailBodyName}: ${form.name}\n${t.contact.mailBodyEmail}: ${form.email}\n\n${form.message}`;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(
      activeSubject || t.contact.defaultSubject,
    )}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  }

  const label = "mb-2 block text-[14.5px] font-semibold";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div data-reveal="" className="lg:col-span-5">
          <h2 id="contact-title" className="section-title">
            {t.contact.title}
          </h2>
          <p className="lead mt-6">{t.contact.lead}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="font-display link mt-8 inline-block text-[clamp(1.5rem,2.6vw,2rem)] font-semibold"
            translate="no"
          >
            {EMAIL}
          </a>
          <p className="mt-2 text-[var(--ink-2)]">{t.contact.locationLine}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.contact.socialsAria}>
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px] font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon name={s.name} />
                  {s.name}
                  <span className="sr-only">{t.contact.opensNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          data-reveal="frame"
          style={{ ["--delay" as string]: "100ms" }}
          className="panel grid content-start gap-5 p-6 sm:p-8 lg:col-span-7"
        >
          <fieldset>
            <legend className={label}>{t.contact.topicLegend}</legend>
            <div className="flex flex-wrap gap-2">
              {t.contact.topics.map((topic, idx) => {
                const on = topicIdx === idx || (topicIdx === null && form.subject === topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onSelectTopic(idx)}
                    className="inline-flex min-h-[40px] items-center rounded-full border px-4 text-[14.5px] font-medium transition-colors"
                    style={{
                      background: on ? "var(--accent)" : "transparent",
                      color: on ? "var(--on-accent)" : "var(--ink)",
                      borderColor: on ? "var(--accent)" : "var(--line-strong)",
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
              <label htmlFor="f-name" className={label}>
                {t.contact.nameLabel}
              </label>
              <input
                id="f-name"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={set("name")}
                placeholder={t.contact.namePlaceholder}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="f-email" className={label}>
                {t.contact.emailLabel}
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
                value={form.email}
                onChange={set("email")}
                placeholder={t.contact.emailPlaceholder}
                className="field"
              />
            </div>
          </div>
          <div>
            <label htmlFor="f-subject" className={label}>
              {t.contact.subjectLabel}
            </label>
            <input
              id="f-subject"
              name="subject"
              autoComplete="off"
              value={activeSubject}
              onChange={set("subject")}
              placeholder={t.contact.subjectPlaceholder}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="f-message" className={label}>
              {t.contact.messageLabel}
            </label>
            <textarea
              id="f-message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={set("message")}
              placeholder={t.contact.messagePlaceholder}
              className="field resize-y"
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary w-full sm:w-auto sm:min-w-[200px]">
              {t.contact.submitBtn}
            </button>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="min-h-[1.5em] text-[15px] font-medium text-[var(--accent)]"
          >
            {sent ? t.contact.statusSent : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
