import { TechChip } from "@/components/icons/TechIcon";
import type { ProjectKind } from "@/data/profile";
import { useI18n } from "@/i18n";
import type { ProjectItem } from "@/i18n/types";

function ExternalIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

const highlighted: ProjectKind[] = ["production", "client"];

/** A screenshot inside a thin browser frame. */
function Screenshot({ p }: { p: ProjectItem }) {
  if (!p.image) return null;
  const host = p.url ? new URL(p.url).host : p.kind === "design" ? "figma.com" : p.name;
  return (
    <figure
      data-reveal="frame"
      style={{ ["--delay" as string]: "80ms" }}
      className="mt-6 overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface-2)] shadow-[var(--shadow)]"
    >
      <div
        aria-hidden="true"
        className="flex h-8 items-center gap-1.5 border-b border-[var(--line)] px-3"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
        <span className="ml-3 truncate text-[12px] text-[var(--ink-2)]" translate="no">
          {host}
        </span>
      </div>
      <img
        src={p.image.src}
        alt={p.image.alt}
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/9] w-full object-cover object-top"
      />
    </figure>
  );
}

function ProjectRow({
  p,
  opensNewTab,
  techStackAria,
}: {
  p: ProjectItem;
  opensNewTab: string;
  techStackAria: (name: string) => string;
}) {
  const host = p.url ? new URL(p.url).host : null;
  const hot = highlighted.includes(p.kind);
  return (
    <article
      data-reveal=""
      className="grid gap-6 border-t border-[var(--line)] py-10 first:border-t-0 first:pt-2 md:grid-cols-[12rem_1fr] md:gap-10 lg:grid-cols-[14rem_1fr]"
    >
      <div className="grid content-start gap-3 text-[14.5px]">
        {p.timeline ? <p className="font-medium">{p.timeline}</p> : null}
        {p.role ? <p className="text-[var(--ink-2)]">{p.role}</p> : null}
        <p>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold"
            style={{
              background: hot ? "var(--accent-soft)" : "var(--surface-2)",
              color: hot ? "var(--accent)" : "var(--ink-2)",
            }}
          >
            {p.kind === "production" ? (
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            ) : null}
            {p.status}
          </span>
        </p>
      </div>

      <div className="min-w-0">
        <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em]">
          {p.name}
        </h3>
        {host ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-2 inline-flex items-center gap-1 text-[15px] font-medium"
            translate="no"
          >
            {host}
            <ExternalIcon />
            <span className="sr-only">{opensNewTab}</span>
          </a>
        ) : null}
        <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed">{p.summary}</p>
        <Screenshot p={p} />
        <ul className="mt-6 grid max-w-[66ch] gap-2.5 text-[15.5px] leading-relaxed text-[var(--ink-2)]">
          {p.points.map((pt) => (
            <li key={pt} className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.7em] h-px w-2.5 bg-[var(--line-strong)]"
              />
              {pt}
            </li>
          ))}
        </ul>
        {p.stack.length ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={techStackAria(p.name)}>
            {p.stack.map((s) => (
              <li key={s}>
                <TechChip name={s} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function Group({
  title,
  items,
  opensNewTab,
  techStackAria,
}: {
  title: string;
  items: ProjectItem[];
  opensNewTab: string;
  techStackAria: (name: string) => string;
}) {
  if (!items.length) return null;
  return (
    <>
      <h3
        data-reveal=""
        className="mt-16 text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.02em]"
      >
        {title}
      </h3>
      <div className="mt-6">
        {items.map((p) => (
          <ProjectRow key={p.id} p={p} opensNewTab={opensNewTab} techStackAria={techStackAria} />
        ))}
      </div>
    </>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const shipped = t.projects.items.filter((p) => highlighted.includes(p.kind));
  const design = t.projects.items.filter((p) => p.kind === "design");
  const academic = t.projects.items.filter((p) => p.kind === "academic");

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <h2 id="projects-title" data-reveal="" className="section-title">
          {t.projects.title}
        </h2>
        <p data-reveal="" style={{ ["--delay" as string]: "80ms" }} className="lead mt-6">
          {t.projects.lead}
        </p>

        <div className="panel mt-12 px-5 sm:px-8 lg:px-10">
          {shipped.map((p) => (
            <ProjectRow
              key={p.id}
              p={p}
              opensNewTab={t.projects.opensNewTab}
              techStackAria={t.projects.techStackAria}
            />
          ))}
        </div>

        <Group
          title={t.projects.designHeading}
          items={design}
          opensNewTab={t.projects.opensNewTab}
          techStackAria={t.projects.techStackAria}
        />
        <Group
          title={t.projects.academicHeading}
          items={academic}
          opensNewTab={t.projects.opensNewTab}
          techStackAria={t.projects.techStackAria}
        />
      </div>
    </section>
  );
}
