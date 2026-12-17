import { useI18n } from "@/i18n";

export default function Awards() {
  const { t } = useI18n();

  return (
    <section id="awards" aria-labelledby="awards-title" className="section">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="awards-title" data-reveal="" className="section-title">
            {t.awards.title}
          </h2>
          <p data-reveal="" style={{ ["--delay" as string]: "80ms" }} className="lead mt-6">
            {t.awards.lead}
          </p>
          <ul
            data-reveal=""
            style={{ ["--delay" as string]: "140ms" }}
            className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]"
          >
            {t.awards.items.map((c) => (
              <li key={c.code} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <span className="font-display text-[15px] font-semibold" translate="no">
                  {c.code}
                </span>
                <span className="text-[15.5px] leading-snug">
                  {c.name}
                  <span className="block text-[14px] text-[var(--ink-2)]">{c.issuer}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 lg:col-span-7">
          <img
            data-reveal="frame"
            style={{ ["--delay" as string]: "80ms" }}
            src="/images/bees-type-2025-giai-thuong.jpg"
            alt={t.awards.stagePhotoAlt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-[var(--radius)] border border-[var(--line)] object-cover"
          />
          <img
            data-reveal="frame"
            style={{ ["--delay" as string]: "160ms" }}
            src="/images/bees-type-2025-tap-the.jpg"
            alt={t.awards.groupPhotoAlt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-[16/7] w-full rounded-[var(--radius)] border border-[var(--line)] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
