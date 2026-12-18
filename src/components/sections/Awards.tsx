import { useI18n } from "@/i18n";

export default function Awards() {
  const { t, locale } = useI18n();

  return (
    <section id="awards" className="section ground-inverse border-y border-[var(--line)]">
      <div className="wrap">
        <div className="eyebrow">
          <span>04</span>
          <span aria-hidden="true">·</span>
          <span>{locale === "vi" ? "GIẢI THƯỞNG & CHỨNG CHỈ" : "HONORS & CERTIFICATIONS"}</span>
        </div>

        <h2 className="h2-runon mt-3">
          {t.awards.heading} <span className="muted">{t.awards.headingMuted}</span>
        </h2>

        {/* Documentary photographs (zero captions underneath per tasteskill craft rule) */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="media-frame aspect-[16/10] overflow-hidden rounded-[18px] border border-[var(--line)]">
            <img
              src="/images/bees-type-2025-giai-thuong.jpg"
              alt={t.awards.stagePhotoAlt}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="media-zoom h-full w-full object-cover object-center"
            />
          </div>

          <div className="media-frame aspect-[16/10] overflow-hidden rounded-[18px] border border-[var(--line)]">
            <img
              src="/images/bees-type-2025-tap-the.jpg"
              alt={t.awards.groupPhotoAlt}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="media-zoom h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* 3 Architectural Certification Columns */}
        <div className="mt-10 grid gap-8 border-t border-[var(--line)] pt-8 md:grid-cols-3">
          {t.awards.items.map((item) => (
            <article key={item.code} className="flex flex-col">
              <span className="font-mono text-[12.5px] font-medium text-[var(--accent)]">
                {item.code}
              </span>
              <h3 className="mt-2 text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-[var(--ink)]">
                {item.name}
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[var(--muted)]">{item.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
