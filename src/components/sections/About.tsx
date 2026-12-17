import { EMAIL, SITE_DOMAIN, SITE_URL } from "@/data/profile";
import { useI18n } from "@/i18n";

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" aria-labelledby="about-title" className="section section-alt">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 id="about-title" className="section-title">
            {t.about.title}
          </h2>
          <p className="lead mt-6">{t.about.p1}</p>
          <p className="lead mt-4">{t.about.p2}</p>

          <dl className="mt-9 grid grid-cols-2 gap-4 sm:gap-5">
            {t.about.metrics.map((m) => (
              <div key={m.label} className="panel flex flex-col justify-between p-5">
                <dd className="font-display tabular text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-none tracking-[-0.03em] text-[var(--ink)]">
                  {m.value}
                </dd>
                <dt className="mt-2.5 text-[14.5px] leading-snug text-[var(--ink-2)]">{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="panel overflow-hidden shadow-[var(--shadow-sm)] lg:col-span-5">
          <div className="media-frame">
            <img
              src="/images/thanhbt-portrait.jpg"
              alt={t.about.portraitAlt}
              width={720}
              height={720}
              loading="lazy"
              decoding="async"
              className="media-zoom block aspect-[16/11] w-full object-cover"
              style={{ objectPosition: "50% 22%" }}
            />
          </div>

          <dl className="divide-y divide-[var(--line)] px-5 sm:px-6">
            {t.about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
                <dt className="text-[13.5px] font-medium text-[var(--ink-2)]">{f.label}</dt>
                <dd className="text-[15px] font-medium leading-snug text-[var(--ink)]">
                  {f.value}
                </dd>
              </div>
            ))}
            <div className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
              <dt className="text-[13.5px] font-medium text-[var(--ink-2)]">
                {t.about.websiteLabel}
              </dt>
              <dd className="text-[15px] font-medium">
                <a href={SITE_URL} className="link" translate="no">
                  {SITE_DOMAIN}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
              <dt className="text-[13.5px] font-medium text-[var(--ink-2)]">
                {t.about.emailLabel}
              </dt>
              <dd className="text-[15px] font-medium">
                <a href={`mailto:${EMAIL}`} className="link" translate="no">
                  {EMAIL}
                </a>
              </dd>
            </div>
          </dl>

          <div className="border-t border-[var(--line)] bg-[var(--bg)] p-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13.5px] leading-snug text-[var(--ink-2)]">{t.cv.cardNote}</p>
              <a
                href={t.cv.href}
                download={t.cv.filename}
                className="btn btn-primary min-h-[44px] shrink-0 px-4 text-[14.5px]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m0 0-4-4m4 4 4-4" />
                  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
                <span>{t.cv.downloadCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
