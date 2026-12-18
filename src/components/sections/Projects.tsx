import { useCallback, useEffect, useRef, useState } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n";
import type { ProjectItem } from "@/i18n/types";

type FilterKey = "all" | "shipped" | "design" | "academic";

const AUTO_INTERVAL_MS = 4600;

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

function ProjectStageVisual({ item, locale }: { item: ProjectItem; locale: string }) {
  if (item.image) {
    return (
      <div className="relative flex h-full min-h-[260px] w-full flex-col justify-end overflow-hidden bg-[var(--bg-elev)] p-3 sm:min-h-[410px] sm:p-6">
        <div className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[14px] border border-[var(--line-strong)] bg-[var(--card)] shadow-[0_22px_50px_-22px_rgba(0,0,0,0.38)]">
          <div className="flex h-9 items-center gap-2 border-b border-[var(--line)] px-3.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
            </span>
            <span className="ml-1 truncate font-mono text-[12px] text-[var(--muted)]">
              {item.url ? cleanHost(item.url) : item.name}
            </span>
            <span className="ml-auto rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
              {item.status}
            </span>
          </div>
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg-elev)]">
            <img
              src={item.image.src}
              alt={item.image.alt}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="block h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (item.id === "tech-blog") {
    return (
      <div className="relative flex h-full min-h-[260px] w-full items-center justify-center bg-[var(--bg-elev)] p-4 sm:min-h-[410px] sm:p-8">
        <div className="w-full max-w-[680px] overflow-hidden rounded-[14px] border border-[var(--line-strong)] bg-[var(--card)] shadow-[0_22px_50px_-22px_rgba(0,0,0,0.34)]">
          <div className="flex min-h-[40px] items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
              </span>
              <span className="ml-1 truncate font-mono text-[12px] font-medium text-[var(--ink)] sm:text-[12.5px]">
                thanhbtdev.id.vn
              </span>
            </div>
            <span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
              #1 Google · 32.6% CTR
            </span>
          </div>
          <div className="space-y-2 p-4 font-mono text-[12.5px] leading-[1.65] sm:p-5 sm:text-[13px]">
            <div className="text-[var(--muted)]">
              ~/thanhbt/blog <span className="text-[var(--accent)]">$</span>{" "}
              <span className="font-medium text-[var(--ink)]">pnpm db:migrate --up</span>
            </div>
            <div className="grid gap-1.5 pt-1">
              {[
                ["01_posts_ssr.ts", "SSR schema & slugs", "38ms"],
                ["02_redis_cache.ts", "TTL 300s query cache", "19ms"],
                ["03_sitemap_seo.ts", "Search Console indexed", "64ms"],
                ["04_turnstile.ts", "Bot shield verified", "27ms"],
              ].map(([file, desc, ms]) => (
                <div
                  key={file}
                  className="flex items-center justify-between gap-3 rounded-[8px] bg-[var(--bg-elev)] px-3 py-1.5"
                >
                  <span className="flex items-center gap-2 font-medium text-[var(--ink)]">
                    <span className="text-[var(--accent)]">✓</span>
                    <span>{file}</span>
                  </span>
                  <span className="hidden text-[var(--muted)] sm:inline">{desc}</span>
                  <span className="tabular text-[var(--muted)]">{ms}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-[var(--line)] pt-2.5 text-[12px]">
              <span className="font-medium text-[var(--accent)]">
                ● Ready — Docker Compose + Caddy TLS online
              </span>
              <span className="text-[var(--muted)]">rollback-safe</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[260px] w-full items-center justify-center bg-[var(--bg-elev)] p-4 sm:min-h-[410px] sm:p-8">
      <div className="w-full max-w-[680px] overflow-hidden rounded-[14px] border border-[var(--line-strong)] bg-[var(--card)] p-5 shadow-[0_22px_50px_-22px_rgba(0,0,0,0.32)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3.5">
          <div className="flex items-center gap-2 font-mono text-[12.5px]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="font-medium text-[var(--ink)]">
              {item.url ? cleanHost(item.url) : item.name}
            </span>
          </div>
          <span className="font-mono text-[11.5px] text-[var(--muted)]">
            {item.role} {item.timeline ? `· ${item.timeline}` : ""}
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {item.points.map((pt) => (
            <div
              key={pt}
              className="flex items-start gap-2.5 rounded-[10px] bg-[var(--bg-elev)] px-3.5 py-2.5 text-[14px] leading-[1.55] text-[var(--ink)]"
            >
              <span className="mt-0.5 font-mono text-[var(--accent)]">→</span>
              <span>{pt}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-[var(--muted)]">
            {locale === "vi" ? "Kiến trúc công nghệ" : "Core stack"}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <span key={tech} className="chip">
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t, locale } = useI18n();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const visible = t.projects.items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "shipped") return item.kind === "production" || item.kind === "client";
    if (filter === "design") return item.kind === "design";
    return item.kind === "academic";
  });

  const safeIndex = visible.length > 0 ? index % visible.length : 0;
  const current = visible[safeIndex] ?? visible[0];

  const goNext = useCallback(() => {
    if (visible.length <= 1) return;
    setIndex((prev) => (prev + 1) % visible.length);
  }, [visible.length]);

  const goPrev = useCallback(() => {
    if (visible.length <= 1) return;
    setIndex((prev) => (prev - 1 + visible.length) % visible.length);
  }, [visible.length]);

  const isAutoRunning = !reduced && !paused && !hovering && visible.length > 1;

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (activeBtn) {
      const targetLeft = activeBtn.offsetLeft - rail.clientWidth / 2 + activeBtn.offsetWidth / 2;
      rail.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: reduced ? "auto" : "smooth",
      });
    }
  }, [safeIndex, filter, reduced]);

  useEffect(() => {
    const bar = progressRef.current;
    if (!isAutoRunning) {
      if (bar) bar.style.transform = "scaleX(0)";
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / AUTO_INTERVAL_MS);
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (elapsed >= AUTO_INTERVAL_MS) {
        goNext();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isAutoRunning, safeIndex, filter, goNext]);

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "shipped", label: t.projects.filters.shipped },
    { key: "design", label: t.projects.filters.design },
    { key: "academic", label: t.projects.filters.academic },
  ];

  return (
    <section id="projects" className="section section-rule">
      <div className="wrap">
        {/* Concise Header + Category Filter */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="eyebrow">
              <span>01</span>
              <span aria-hidden="true">·</span>
              <span>{locale === "vi" ? "DỰ ÁN" : "PROJECTS"}</span>
            </div>
            <h2 className="section-heading mt-2.5">{t.projects.heading}</h2>
            <p className="section-sub">{t.projects.headingMuted}</p>
          </div>

          <div role="group" aria-label={t.projects.filterAria} className="seg self-start">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={filter === tab.key}
                onClick={() => {
                  setFilter(tab.key);
                  setIndex(0);
                }}
                className="seg__btn"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Single-Column (1 col) Auto-Advancing Project Showcase */}
        {current ? (
          <div
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="mt-8 overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--card)] shadow-sm"
          >
            {/* Top Progress Line */}
            <div className="relative h-[2.5px] w-full bg-[var(--line)]">
              <span
                ref={progressRef}
                aria-hidden="true"
                style={{ transform: "scaleX(0)" }}
                className="block h-full w-full origin-left bg-[var(--accent)]"
              />
            </div>

            {/* Project Selector Rail & Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 sm:px-6">
              <div
                ref={railRef}
                className="relative flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <span className="mr-1.5 shrink-0 font-mono text-[12.5px] font-medium tabular text-[var(--muted)]">
                  {String(safeIndex + 1).padStart(2, "0")}/{String(visible.length).padStart(2, "0")}
                </span>
                {visible.map((proj, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setIndex(idx)}
                      className={`shrink-0 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-[var(--action)] text-[var(--action-ink)]"
                          : "text-[var(--muted)] hover:bg-[var(--bg-elev)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {proj.name}
                    </button>
                  );
                })}
              </div>

              {visible.length > 1 ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    aria-label={
                      paused
                        ? locale === "vi"
                          ? "Tiếp tục tự động chuyển dự án"
                          : "Resume project autoplay"
                        : locale === "vi"
                          ? "Tạm dừng tự động chuyển dự án"
                          : "Pause project autoplay"
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
                  >
                    {paused ? (
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M5.2 3.6v8.8c0 .6.66.98 1.18.65l6.5-4.4a.78.78 0 0 0 0-1.3L6.38 2.95c-.52-.33-1.18.05-1.18.65Z" />
                      </svg>
                    ) : (
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                        <rect x="4.2" y="3.2" width="2.7" height="9.6" rx="0.8" />
                        <rect x="9.1" y="3.2" width="2.7" height="9.6" rx="0.8" />
                      </svg>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={locale === "vi" ? "Dự án trước" : "Previous project"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={locale === "vi" ? "Dự án tiếp theo" : "Next project"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
                  >
                    →
                  </button>
                </div>
              ) : null}
            </div>

            {/* Active Single-Column Slide */}
            <article key={current.id} data-testid="active-project-slide" className="flex flex-col">
              <ProjectStageVisual item={current} locale={locale} />

              <div className="border-t border-[var(--line)] p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="font-mono text-[12px] text-[var(--muted)]">
                      {current.status}
                      {current.timeline ? ` · ${current.timeline}` : ""} · {current.role}
                    </div>
                    <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[25px]">
                      {current.name}
                    </h3>
                  </div>

                  {current.url ? (
                    <a
                      href={current.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${current.name} — ${cleanHost(current.url)} ${t.projects.opensNewTab}`}
                      className="btn-ink group self-start !min-h-[40px] !px-4 !text-[13.5px]"
                    >
                      <span>{cleanHost(current.url)}</span>
                      <ExternalArrow />
                    </a>
                  ) : null}
                </div>

                <p className="mt-3 max-w-[74ch] text-[15.5px] leading-[1.62] text-[var(--ink-2)]">
                  {current.summary}
                </p>

                <ul
                  aria-label={t.projects.techStackAria(current.name)}
                  className="mt-4 flex flex-wrap items-center gap-1.5"
                >
                  {current.stack.map((tech) => (
                    <li key={tech} className="chip">
                      <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        ) : null}
      </div>
    </section>
  );
}
