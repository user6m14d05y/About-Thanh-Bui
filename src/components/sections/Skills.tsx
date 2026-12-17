import { useI18n } from "@/i18n";

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="skills-title" className="section-title lg:col-span-7">
            {t.skills.title}
          </h2>
          <p className="lead lg:col-span-5">{t.skills.lead}</p>
        </div>

        <dl className="panel mt-12 divide-y divide-[var(--line)]">
          {t.skills.groups.map((g) => (
            <div
              key={g.label}
              className="grid gap-3 px-5 py-5 sm:px-7 md:grid-cols-[13rem_1fr] md:items-center md:gap-8"
            >
              <dt className="font-display text-[16px] font-semibold">{g.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
