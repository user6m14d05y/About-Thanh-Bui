import { useState } from "react";
import { TechChip } from "@/components/icons/TechIcon";
import type { ProjectKind } from "@/data/profile";
import { useI18n } from "@/i18n";
import type { Dictionary, ProjectItem } from "@/i18n/types";

type FilterKey = "all" | "shipped" | "design" | "academic";

function ExternalIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function BrowserChrome({ host }: { host: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-9 items-center gap-1.5 border-b border-[var(--line)] bg-[var(--surface)] px-3.5"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
      <span
        className="ml-2.5 truncate rounded bg-[var(--bg)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--ink-2)]"
        translate="no"
      >
        {host}
      </span>
    </div>
  );
}

/** Live HTML product UI frames for projects without static raster files (tasteskill app-frame). */
function ProjectAppFrame({
  kind,
  host,
  mocks,
}: {
  kind: "tech-blog" | "camera-store";
  host: string;
  mocks: Dictionary["projects"]["mocks"];
}) {
  if (kind === "tech-blog") {
    return (
      <div
        role="img"
        aria-label={mocks.techBlogAria}
        className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg)]"
      >
        <BrowserChrome host={host} />
        <div aria-hidden="true" className="grid gap-3.5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)]">
              {mocks.techBlogTag}
            </span>
            <span className="tabular text-[12px] font-medium text-[var(--ink-2)]" translate="no">
              200 OK · SSR · TLS 1.3
            </span>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-4">
            <p className="font-display text-[16px] font-semibold leading-snug text-[var(--ink)]">
              {mocks.techBlogHeadline}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
                <span className="block text-[12px] text-[var(--ink-2)]">Google Search</span>
                <span className="tabular text-[14px] font-semibold text-[var(--accent)]">
                  {mocks.techBlogMetric1}
                </span>
              </div>
              <div className="rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
                <span className="block text-[12px] text-[var(--ink-2)]">Analytics</span>
                <span className="tabular text-[14px] font-semibold text-[var(--ink)]">
                  {mocks.techBlogMetric2}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[12.5px]">
            <div className="flex items-center gap-2 text-[var(--ink)]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="truncate font-medium">{mocks.techBlogMigration}</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--ink-2)]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--line-strong)]" />
              <span className="truncate">{mocks.techBlogPipeline}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={mocks.cameraAria}
      className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg)]"
    >
      <BrowserChrome host={host} />
      <div aria-hidden="true" className="grid gap-3.5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)]">
            {mocks.cameraTag}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {mocks.cameraCategories.map((cat, idx) => (
              <span
                key={cat}
                className={`rounded-[6px] border px-2 py-0.5 text-[11.5px] font-medium ${
                  idx === 0
                    ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--ink)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)]"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <p className="font-display text-[15.5px] font-semibold leading-snug text-[var(--ink)]">
          {mocks.cameraHeadline}
        </p>

        <div className="grid gap-2">
          {mocks.cameraItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--ink-2)"
                  strokeWidth="1.75"
                  className="shrink-0"
                >
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-[var(--ink)]">
                    {item.name}
                  </p>
                  <p className="truncate text-[12px] text-[var(--ink-2)]">{item.spec}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--accent)]">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ p, mocks }: { p: ProjectItem; mocks: Dictionary["projects"]["mocks"] }) {
  const host = p.url ? new URL(p.url).host : p.kind === "design" ? "figma.com" : p.name;

  if (p.image) {
    return (
      <div className="media-frame overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface-2)]">
        <BrowserChrome host={host} />
        <div className="overflow-hidden">
          <img
            src={p.image.src}
            alt={p.image.alt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="media-zoom block aspect-[16/9] w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (p.mock) {
    return <ProjectAppFrame kind={p.mock} host={host} mocks={mocks} />;
  }

  return null;
}

const shippedKinds: ProjectKind[] = ["production", "client"];

function FeaturedProjectCard({
  p,
  visitLiveCta,
  opensNewTab,
  techStackAria,
  mocks,
}: {
  p: ProjectItem;
  visitLiveCta: string;
  opensNewTab: string;
  techStackAria: (name: string) => string;
  mocks: Dictionary["projects"]["mocks"];
}) {
  const host = p.url ? new URL(p.url).host : null;
  const hot = shippedKinds.includes(p.kind);

  return (
    <article className="card-interactive grid items-start gap-7 p-5 sm:p-7 lg:grid-cols-12 lg:gap-9">
      <div className="min-w-0 lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold"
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
          {p.role ? <span className="font-medium text-[var(--ink-2)]">{p.role}</span> : null}
          {p.timeline ? <span className="tabular text-[var(--ink-2)]">· {p.timeline}</span> : null}
        </div>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-[clamp(1.45rem,2.3vw,1.95rem)] font-semibold leading-tight tracking-[-0.02em] text-[var(--ink)]">
            {p.name}
          </h3>
          {host && p.url ? (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${visitLiveCta}: ${host} ${opensNewTab}`}
              className="link inline-flex min-h-[44px] items-center gap-1 text-[14.5px] font-medium"
              translate="no"
            >
              <span>{host}</span>
              <ExternalIcon />
            </a>
          ) : null}
        </div>

        <p className="mt-2.5 text-[16px] leading-relaxed text-[var(--ink)]">{p.summary}</p>

        <ul className="mt-4 grid gap-2 text-[15px] leading-relaxed text-[var(--ink-2)]">
          {p.points.map((pt) => (
            <li key={pt} className="relative pl-4">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.72em] h-[2px] w-2 bg-[var(--accent)]"
              />
              {pt}
            </li>
          ))}
        </ul>

        {p.stack.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={techStackAria(p.name)}>
            {p.stack.map((s) => (
              <li key={s}>
                <TechChip name={s} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="min-w-0 lg:col-span-6">
        <ProjectVisual p={p} mocks={mocks} />
      </div>
    </article>
  );
}

function AcademicCard({
  p,
  techStackAria,
}: {
  p: ProjectItem;
  techStackAria: (name: string) => string;
}) {
  return (
    <article className="card-interactive flex flex-col justify-between p-6 sm:p-7">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--ink-2)]">
          <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 font-semibold text-[var(--ink-2)]">
            {p.status}
          </span>
          {p.role ? <span className="font-medium">{p.role}</span> : null}
          {p.timeline ? <span className="tabular">· {p.timeline}</span> : null}
        </div>

        <h4 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
          {p.name}
        </h4>
        <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--ink)]">{p.summary}</p>

        <ul className="mt-4 grid gap-2 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
          {p.points.map((pt) => (
            <li key={pt} className="relative pl-4">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.72em] h-[2px] w-2 bg-[var(--line-strong)]"
              />
              {pt}
            </li>
          ))}
        </ul>
      </div>

      {p.stack.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={techStackAria(p.name)}>
          {p.stack.map((s) => (
            <li key={s}>
              <TechChip name={s} />
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<FilterKey>("all");

  const featured = t.projects.items.filter((p) => {
    if (p.kind === "academic") return false;
    if (filter === "all") return true;
    if (filter === "shipped") return shippedKinds.includes(p.kind);
    if (filter === "design") return p.kind === "design";
    return false;
  });

  const academic = t.projects.items.filter((p) => {
    if (p.kind !== "academic") return false;
    return filter === "all" || filter === "academic";
  });

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "shipped", label: t.projects.filters.shipped },
    { key: "design", label: t.projects.filters.design },
    { key: "academic", label: t.projects.filters.academic },
  ];

  return (
    <section id="projects" aria-labelledby="projects-title" className="section section-alt">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="projects-title" className="section-title">
              {t.projects.title}
            </h2>
            <p className="lead mt-4">{t.projects.lead}</p>
          </div>

          <div role="group" aria-label={t.projects.filterAria} className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(btn.key)}
                  className="tabular inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border px-3.5 text-[14px] font-medium transition-colors"
                  style={{
                    background: active ? "var(--accent)" : "var(--surface)",
                    color: active ? "var(--on-accent)" : "var(--ink)",
                    borderColor: active ? "var(--accent)" : "var(--line)",
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {featured.length > 0 ? (
          <div className="mt-10 grid gap-6">
            {featured.map((p) => (
              <FeaturedProjectCard
                key={p.id}
                p={p}
                visitLiveCta={t.projects.visitLiveCta}
                opensNewTab={t.projects.opensNewTab}
                techStackAria={t.projects.techStackAria}
                mocks={t.projects.mocks}
              />
            ))}
          </div>
        ) : null}

        {academic.length > 0 ? (
          <div className={featured.length > 0 ? "mt-12" : "mt-10"}>
            <h3 className="text-[clamp(1.35rem,2.1vw,1.75rem)] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              {t.projects.academicHeading}
            </h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {academic.map((p) => (
                <AcademicCard key={p.id} p={p} techStackAria={t.projects.techStackAria} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
