import { EMAIL } from "@/data/profile";
import { useI18n } from "@/i18n";

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="about-title" data-reveal="" className="section-title">
            {t.about.title}
          </h2>
          <p data-reveal="" style={{ ["--delay" as string]: "80ms" }} className="lead mt-7">
            {t.about.p1}
          </p>
          <p data-reveal="" style={{ ["--delay" as string]: "150ms" }} className="lead mt-5">
            {t.about.p2}
          </p>
        </div>

        <div
          data-reveal="frame"
          style={{ ["--delay" as string]: "120ms" }}
          className="panel overflow-hidden lg:col-span-5"
        >
          <img
            src="/images/thanh-bui-portrait.jpg"
            alt={t.about.portraitAlt}
            width={720}
            height={720}
            loading="lazy"
            decoding="async"
            className="aspect-[5/4] w-full object-cover"
            style={{ objectPosition: "50% 22%" }}
          />
          <dl className="divide-y divide-[var(--line)] px-6 sm:px-7">
            {t.about.facts.map((f, idx) => (
              <div key={idx} className="grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <dt className="text-[14px] font-semibold text-[var(--ink-2)]">{f.label}</dt>
                <dd className="text-[15.5px] leading-snug">{f.value}</dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="text-[14px] font-semibold text-[var(--ink-2)]">
                {t.about.emailLabel}
              </dt>
              <dd className="text-[15.5px]">
                <a href={`mailto:${EMAIL}`} className="link" translate="no">
                  {EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
