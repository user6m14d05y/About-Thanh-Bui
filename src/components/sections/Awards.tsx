import { useI18n } from "@/i18n";

export default function Awards() {
  const { t } = useI18n();

  return (
    <section id="awards" aria-labelledby="awards-title" className="section">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="awards-title" className="section-title">
            {t.awards.title}
          </h2>
          <p className="lead mt-5">{t.awards.lead}</p>

          <ul className="panel mt-8 divide-y divide-[var(--line)] overflow-hidden">
            {t.awards.items.map((c) => (
              <li key={c.code} className="grid gap-1 px-5 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                <span
                  className="font-display tabular text-[14.5px] font-semibold text-[var(--accent)]"
                  translate="no"
                >
                  {c.code}
                </span>
                <span className="text-[15.5px] font-medium leading-snug text-[var(--ink)]">
                  {c.name}
                  <span className="mt-0.5 block text-[13.5px] font-normal text-[var(--ink-2)]">
                    {c.issuer}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-5 lg:col-span-7">
          <div className="media-frame rounded-[var(--radius-lg)] border border-[var(--line)]">
            <img
              src="/images/bees-type-2025-giai-thuong.jpg"
              alt={t.awards.stagePhotoAlt}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="media-zoom block aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="media-frame rounded-[var(--radius-lg)] border border-[var(--line)]">
            <img
              src="/images/bees-type-2025-tap-the.jpg"
              alt={t.awards.groupPhotoAlt}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="media-zoom block aspect-[16/8] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
