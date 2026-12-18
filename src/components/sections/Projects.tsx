import { useState, type CSSProperties } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/i18n";
import type { ProjectItem } from "@/i18n/types";

type FilterKey = "all" | "shipped" | "design" | "academic";

function ExternalArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" />
    </svg>
  );
}

function cleanHost(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function StackList({ stack, ariaLabel }: { stack: string[]; ariaLabel: string }) {
  return (
    <ul aria-label={ariaLabel} className="flex flex-wrap items-center gap-1.5">
      {stack.map((tech) => (
        <li key={tech} className="chip">
          <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
          <span>{tech}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<FilterKey>("all");

  const skyPalette =
    theme === "dark"
      ? '{"bg":"#131e28","surface":"#1c2c3a","accent":"#3b82a6"}'
      : '{"bg":"#c6d3df","surface":"#dde6ee","accent":"#5f84a2"}';

  const sandPalette =
    theme === "dark"
      ? '{"bg":"#211c16","surface":"#2f2820","accent":"#b08454"}'
      : '{"bg":"#d9ccb7","surface":"#eae1d3","accent":"#a8794a"}';

  const matchesFilter = (item: ProjectItem): boolean => {
    if (filter === "all") return true;
    if (filter === "shipped") return item.kind === "production" || item.kind === "client";
    if (filter === "design") return item.kind === "design";
    return item.kind === "academic";
  };

  const visible = t.projects.items.filter(matchesFilter);
  const oceanSport = visible.find((p) => p.id === "oceansport");
  const techBlog = visible.find((p) => p.id === "tech-blog");
  const galleryItems = visible.filter(
    (p) => p.image && p.id !== "oceansport" && p.id !== "tech-blog",
  );
  const ledgerItems = visible.filter(
    (p) => !p.image && p.id !== "oceansport" && p.id !== "tech-blog",
  );

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "shipped", label: t.projects.filters.shipped },
    { key: "design", label: t.projects.filters.design },
    { key: "academic", label: t.projects.filters.academic },
  ];

  return (
    <section id="projects" className="section section-rule">
      <div className="wrap">
        {/* Header + Recessed Segmented Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow">
              <span>01</span>
              <span aria-hidden="true">·</span>
              <span>{locale === "vi" ? "DỰ ÁN TIÊU BIỂU" : "SELECTED WORK"}</span>
            </div>
            <h2 className="h2-runon mt-3">
              {t.projects.heading} <span className="muted">{t.projects.headingMuted}</span>
            </h2>
          </div>

          <div role="group" aria-label={t.projects.filterAria} className="seg self-start">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className="seg__btn"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 1: Flagship Asymmetric Bento (7fr OceanSport / 5fr Tech Blog with live terminal-run) */}
        {oceanSport || techBlog ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {oceanSport ? (
              <article className="card lg:col-span-7">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--muted)]">
                  <span className="font-mono">
                    {oceanSport.status} · {oceanSport.timeline}
                  </span>
                  {oceanSport.url ? (
                    <a
                      href={oceanSport.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${oceanSport.name} — ${cleanHost(oceanSport.url)} ${t.projects.opensNewTab}`}
                      className="group inline-flex items-center gap-1 font-mono text-[12.5px] font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      <span>{cleanHost(oceanSport.url)}</span>
                      <ExternalArrow />
                    </a>
                  ) : null}
                </div>

                <h3>{oceanSport.name}</h3>
                <p>{oceanSport.summary}</p>

                <div className="mt-4">
                  <StackList
                    stack={oceanSport.stack}
                    ariaLabel={t.projects.techStackAria(oceanSport.name)}
                  />
                </div>

                {oceanSport.image ? (
                  <div
                    className="panel"
                    data-fx="gradient-mesh"
                    data-fx-palette={skyPalette}
                    style={
                      {
                        "--p-h": "clamp(260px, 24vw, 350px)",
                        "--vx": "50%",
                        "--vy": "60%",
                      } as CSSProperties
                    }
                  >
                    <div className="stage">
                      <div
                        className="at-corner fit to-edge"
                        style={
                          {
                            "--ax": "24px",
                            "--ay": "24px",
                            "--cut": "24px",
                          } as CSSProperties
                        }
                      >
                        <div className="ui ui-panel overflow-hidden">
                          <div className="ui-head">
                            <span className="ui-dots" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="ui-title font-mono text-[12px]">
                              oceansport.pro.vn
                            </span>
                            <span className="ui-spacer" />
                            <span className="ui-chip ui-chip--accent">Sepay QR · JWT</span>
                          </div>
                          <div className="media-frame">
                            <img
                              src={oceanSport.image.src}
                              alt={oceanSport.image.alt}
                              loading="lazy"
                              decoding="async"
                              width={1280}
                              height={800}
                              className="media-zoom block h-auto w-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            ) : null}

            {techBlog ? (
              <article className="card lg:col-span-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--muted)]">
                  <span className="font-mono">#1 Google · 32.6% CTR</span>
                  {techBlog.url ? (
                    <a
                      href={techBlog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${techBlog.name} — ${cleanHost(techBlog.url)} ${t.projects.opensNewTab}`}
                      className="group inline-flex items-center gap-1 font-mono text-[12.5px] font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      <span>{cleanHost(techBlog.url)}</span>
                      <ExternalArrow />
                    </a>
                  ) : null}
                </div>

                <h3>{techBlog.name}</h3>
                <p>{techBlog.summary}</p>

                <div className="mt-4">
                  <StackList
                    stack={techBlog.stack.slice(0, 6)}
                    ariaLabel={t.projects.techStackAria(techBlog.name)}
                  />
                </div>

                <div
                  className="panel"
                  data-fx="gradient-mesh"
                  data-fx-palette={sandPalette}
                  style={
                    {
                      "--p-h": "clamp(270px, 24vw, 350px)",
                      "--vx": "48%",
                      "--vy": "58%",
                    } as CSSProperties
                  }
                >
                  <div className="stage stage--fade-b">
                    <div
                      className="at-corner fit"
                      style={{ "--ax": "20px", "--ay": "24px" } as CSSProperties}
                    >
                      <div
                        key={locale}
                        className="ui ui-panel ui-term"
                        data-ui="terminal-run"
                        data-ui-loop
                      >
                        <div className="ui-term__head">
                          <span className="ui-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="ui-term__title">thanhbt/tech-blog</span>
                          <span className="ui-meta">bash</span>
                          <span className="ui-spacer" />
                          <span className="ui-chip ui-chip--plain ui-term__branch">
                            <svg
                              viewBox="0 0 16 16"
                              aria-hidden="true"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="5" cy="3.5" r="1.5" />
                              <circle cx="5" cy="12.5" r="1.5" />
                              <circle cx="11" cy="5.5" r="1.5" />
                              <path d="M5 5v6M11 7c0 2.6-6 1.8-6 4" />
                            </svg>
                            main
                          </span>
                        </div>
                        <div className="ui-term__screen" data-term-screen>
                          <div className="ui-term__track" data-term-track>
                            <div className="ui-term__ln ui-term__cmd">
                              <span className="ui-term__cwd">
                                ~/<span className="ui-term__up">thanhbt/</span>blog
                              </span>
                              <span className="ui-term__sig">$</span>
                              <span className="ui-term__typed" data-term-cmd>
                                pnpm db:migrate --up
                              </span>
                            </div>
                            <div
                              className="ui-term__ln ui-term__meter"
                              data-term-out
                              data-term-meter
                            >
                              <span className="ui-term__bar" style={{ "--p": 1 } as CSSProperties}>
                                <i />
                              </span>
                              <span className="ui-term__count" data-term-count>
                                4 of 4 migrations
                              </span>
                            </div>
                            <div className="ui-term__ln ui-term__log" data-term-out data-term-step>
                              <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">01_posts_ssr.ts</span>
                              <span className="ui-term__n">up</span>
                              <span className="ui-term__t">38ms</span>
                            </div>
                            <div className="ui-term__ln ui-term__log" data-term-out data-term-step>
                              <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">02_redis_cache.ts</span>
                              <span className="ui-term__n">TTL 300s</span>
                              <span className="ui-term__t">19ms</span>
                            </div>
                            <div className="ui-term__ln ui-term__log" data-term-out data-term-step>
                              <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">03_sitemap_seo.ts</span>
                              <span className="ui-term__n">indexed</span>
                              <span className="ui-term__t">64ms</span>
                            </div>
                            <div className="ui-term__ln ui-term__log" data-term-out data-term-step>
                              <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">04_turnstile.ts</span>
                              <span className="ui-term__n">verified</span>
                              <span className="ui-term__t">27ms</span>
                            </div>
                            <div
                              className="ui-term__ln ui-term__gap"
                              data-term-out
                              aria-hidden="true"
                            />
                            <div className="ui-term__ln ui-term__sum" data-term-out>
                              <span className="ui-term__key">Schema</span>
                              <span className="ui-term__val">4 applied</span>
                              <span className="ui-term__dim">(rollback-ready)</span>
                            </div>
                            <div className="ui-term__ln ui-term__done" data-term-out data-term-done>
                              <span className="ui-term__ok">
                                <svg viewBox="0 0 16 16" aria-hidden="true">
                                  <path d="m4.5 8.3 2.4 2.4 4.6-5" />
                                </svg>
                              </span>
                              <b>Ready</b>
                              <span className="ui-term__dim">SSR + Redis online</span>
                            </div>
                            <div className="ui-term__ln ui-term__cmd" data-term-next>
                              <span className="ui-term__cwd">
                                ~/<span className="ui-term__up">thanhbt/</span>blog
                              </span>
                              <span className="ui-term__sig">$</span>
                              <span className="ui-term__typed" />
                              <i className="ui-term__caret" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        ) : null}

        {/* Row 2: Visual Gallery Cards (3-up when all, 2-up when shipped, split feature when single design item) */}
        {galleryItems.length === 1 ? (
          <div className="mt-8">
            {galleryItems.map((item) => (
              <article key={item.id} className="card card--split">
                <div className="card__body">
                  <span className="font-mono text-[12.5px] text-[var(--muted)]">
                    {item.status} · {item.role}
                  </span>
                  <h3 className="card__title mt-2 !text-[24px] !leading-[1.25]">{item.name}</h3>
                  <p className="card__text mt-3">{item.summary}</p>
                  <ul className="card__points">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <StackList stack={item.stack} ariaLabel={t.projects.techStackAria(item.name)} />
                  </div>
                </div>
                {item.image ? (
                  <div className="panel media-frame !min-h-[300px]">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      decoding="async"
                      width={1280}
                      height={800}
                      className="media-zoom h-full w-full object-cover object-top"
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        ) : galleryItems.length > 1 ? (
          <div
            className={`mt-5 grid gap-5 ${
              galleryItems.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {galleryItems.map((item) => (
              <article key={item.id} className="card">
                {item.image ? (
                  <div className="panel panel--top panel--wide media-frame">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      decoding="async"
                      width={1280}
                      height={800}
                      className="media-zoom h-full w-full object-cover object-top"
                    />
                  </div>
                ) : null}
                <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[12px] text-[var(--muted)]">
                  <span>{item.status}</span>
                  <span>{item.role}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <div className="mt-4 pt-1">
                  <StackList stack={item.stack} ariaLabel={t.projects.techStackAria(item.name)} />
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {/* Row 3: Architectural 1px Hairline Ledger for Storefronts & Academic Foundations */}
        {ledgerItems.length > 0 ? (
          <div className="mt-14">
            <h3 className="mb-4 font-mono text-[12.5px] font-medium uppercase tracking-[0.04em] text-[var(--muted)]">
              {t.projects.archiveHeading}
            </h3>
            <div className="rows">
              {ledgerItems.map((item) => (
                <article
                  key={item.id}
                  className="row-item grid items-start gap-4 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 lg:block">
                      <h4 className="text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        {item.name}
                      </h4>
                      {item.timeline ? (
                        <span className="block font-mono text-[12px] text-[var(--muted)] lg:mt-1">
                          {item.timeline} · {item.role}
                        </span>
                      ) : (
                        <span className="block font-mono text-[12px] text-[var(--muted)] lg:mt-1">
                          {item.role}
                        </span>
                      )}
                    </div>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.name} — ${cleanHost(item.url)} ${t.projects.opensNewTab}`}
                        className="group mt-2 inline-flex items-center gap-1 font-mono text-[12.5px] font-medium text-[var(--accent)] hover:underline"
                      >
                        <span>{cleanHost(item.url)}</span>
                        <ExternalArrow />
                      </a>
                    ) : null}
                  </div>

                  <p className="m-0 text-[15.5px] leading-[1.6] text-[var(--ink-2)] lg:col-span-5">
                    {item.summary}
                  </p>

                  <div className="lg:col-span-4 lg:flex lg:justify-end">
                    <StackList stack={item.stack} ariaLabel={t.projects.techStackAria(item.name)} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
