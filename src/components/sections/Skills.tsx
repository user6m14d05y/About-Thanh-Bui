import { TechChip } from "@/components/icons/TechIcon";
import { useI18n } from "@/i18n";

export default function Skills() {
  const { t } = useI18n();
  const topGroups = t.skills.groups.slice(0, 6);
  const aiGroup = t.skills.groups[6];

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="skills-title" className="section-title lg:col-span-7">
            {t.skills.title}
          </h2>
          <p className="lead lg:col-span-5">{t.skills.lead}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topGroups.map((g) => (
            <article key={g.label} className="card-interactive flex flex-col justify-between p-6">
              <div>
                <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                  {g.label}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                  {g.summary}
                </p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s}>
                    <TechChip name={s} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {aiGroup ? (
          <article className="card-interactive mt-5 grid items-center gap-5 p-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                {aiGroup.label}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                {aiGroup.summary}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
              {aiGroup.items.map((s) => (
                <li key={s}>
                  <TechChip name={s} />
                </li>
              ))}
            </ul>
          </article>
        ) : null}
      </div>
    </section>
  );
}
