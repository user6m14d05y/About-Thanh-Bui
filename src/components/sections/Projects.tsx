import { useCallback, useEffect, useState } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n";
import type { ProjectItem } from "@/i18n/types";

const AUTO_INTERVAL_MS = 4200;

function cleanHost(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function FramelessVisual({ item }: { item: ProjectItem }) {
  if (item.image) {
    return (
      <img
        src={item.image.src}
        alt={item.image.alt}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
        className="aspect-[16/9] w-full rounded-[18px] object-cover object-top shadow-[0_24px_56px_-24px_rgba(15,15,14,0.3)]"
      />
    );
  }

  if (item.id === "tech-blog") {
    return (
      <div className="flex aspect-[16/9] w-full flex-col justify-between rounded-[18px] bg-[#0e1013] p-5 text-[#f2f2ef] shadow-[0_24px_56px_-24px_rgba(15,15,14,0.34)] sm:p-9">
        <div className="flex items-center justify-between gap-2 font-mono text-[12px] text-[#8f9198]">
          <span>thanhbtdev.id.vn</span>
          <span className="text-[#4ade9b]">#1 Google · 32.6% CTR</span>
        </div>

        <div className="my-auto space-y-2 font-mono text-[12px] sm:space-y-2.5 sm:text-[13.5px]">
          <div className="text-[#8f9198]">
            ~/thanhbt/blog <span className="text-[#4ade9b]">$</span>{" "}
            <span className="text-[#f2f2ef]">pnpm db:migrate --up</span>
          </div>
          {[
            ["01_posts_ssr.ts", "38ms"],
            ["02_redis_cache.ts", "19ms"],
            ["03_sitemap_seo.ts", "64ms"],
            ["04_turnstile.ts", "27ms"],
          ].map(([file, ms]) => (
            <div key={file} className="flex items-center justify-between text-[#d4d6dc]">
              <span>
                <span className="mr-2 text-[#4ade9b]">✓</span>
                {file}
              </span>
              <span className="tabular text-[#8f9198]">{ms}</span>
            </div>
          ))}
        </div>

        <div className="font-mono text-[11.5px] text-[#4ade9b]">
          ● SSR + Redis + Docker Compose online
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] w-full flex-col justify-between rounded-[18px] bg-[#111317] p-5 text-[#f2f2ef] shadow-[0_24px_56px_-24px_rgba(15,15,14,0.32)] sm:p-9">
      <div className="flex items-center justify-between gap-2 font-mono text-[12px] text-[#8f9198]">
        <span>{item.url ? cleanHost(item.url) : item.status}</span>
        <span>{item.timeline ?? item.role}</span>
      </div>

      <div className="my-auto max-w-[44ch]">
        <p className="m-0 font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[#f2f2ef]">
          {item.name}
        </p>
        <p className="m-0 mt-2.5 text-[13.5px] leading-[1.6] text-[#a6a9b2] sm:text-[15px]">
          {item.points[0] ?? item.summary}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 font-mono text-[12px] text-[#c9ccd4]">
        {item.stack.map((tech) => (
          <span key={tech} className="inline-flex items-center gap-1.5">
            <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
            <span>{tech}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { t, locale } = useI18n();
  const reduced = useReducedMotion();
  const items = t.projects.items;
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);

  const safeIndex = index % items.length;
  const current = items[safeIndex];

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const isAutoRunning = !reduced && !hovering && items.length > 1;

  useEffect(() => {
    if (!isAutoRunning) return;
    const timer = window.setTimeout(goNext, AUTO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isAutoRunning, safeIndex, goNext]);

  return (
    <section id="projects" className="section section-rule">
      <div className="wrap">
        {/* Minimal Open Header Row */}
        <div className="mx-auto flex max-w-[860px] items-end justify-between gap-4">
          <div>
            <div className="eyebrow">
              <span>01</span>
              <span aria-hidden="true">·</span>
              <span>{locale === "vi" ? "DỰ ÁN" : "PROJECTS"}</span>
            </div>
            <h2 className="section-heading mt-2">{t.projects.heading}</h2>
          </div>

          <div className="flex items-center gap-3 pb-1 font-mono text-[13px] text-[var(--muted)]">
            <button
              type="button"
              onClick={goPrev}
              aria-label={locale === "vi" ? "Dự án trước" : "Previous project"}
              className="px-1.5 py-1 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              ←
            </button>
            <span className="tabular text-[var(--ink)]">
              {String(safeIndex + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label={locale === "vi" ? "Dự án tiếp theo" : "Next project"}
              className="px-1.5 py-1 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              →
            </button>
          </div>
        </div>

        {/* Stable hover container + Frameless Single-Column Project Slide */}
        <div
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="mx-auto mt-6 max-w-[860px]"
        >
          <article key={current.id} data-testid="active-project-slide" className="proj-fade">
            <FramelessVisual item={current} />

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[22px] font-medium tracking-[-0.028em] text-[var(--ink)] sm:text-[26px]">
                  {current.name}
                </h3>
                <span className="font-mono text-[12.5px] text-[var(--muted)]">
                  {current.role}
                  {current.timeline ? ` · ${current.timeline}` : ""}
                </span>
              </div>

              {current.url ? (
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${current.name} — ${cleanHost(current.url)} ${t.projects.opensNewTab}`}
                  className="link-inline font-mono text-[13px]"
                >
                  <span>{cleanHost(current.url)}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="font-mono text-[12.5px] text-[var(--muted)]">
                  {current.status}
                </span>
              )}
            </div>

            <p className="mt-2 max-w-[68ch] text-[15.5px] leading-[1.6] text-[var(--ink-2)]">
              {current.summary}
            </p>

            <ul
              aria-label={t.projects.techStackAria(current.name)}
              className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] font-medium text-[var(--ink)]"
            >
              {current.stack.map((tech) => (
                <li key={tech} className="inline-flex items-center gap-1.5">
                  <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Minimal Progress Dots Directly on the Ground */}
        <div
          role="tablist"
          aria-label={locale === "vi" ? "Chọn dự án" : "Select project"}
          className="mx-auto mt-4 flex max-w-[860px] items-center gap-2"
        >
          {items.map((proj, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={proj.name}
                title={proj.name}
                onClick={() => setIndex(idx)}
                className="group py-2"
              >
                <span
                  className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    active
                      ? "w-9 bg-[var(--line-strong)]"
                      : "w-2 bg-[var(--line-strong)] group-hover:bg-[var(--muted)]"
                  }`}
                >
                  {active && !reduced ? (
                    <span
                      key={`${proj.id}-${hovering ? "paused" : "run"}`}
                      style={{ animationPlayState: hovering ? "paused" : "running" }}
                      className="dot-fill block h-full w-full rounded-full bg-[var(--ink)]"
                    />
                  ) : active ? (
                    <span className="block h-full w-full rounded-full bg-[var(--ink)]" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
