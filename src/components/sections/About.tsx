import { useEffect, useMemo, useRef, useState } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { EMAIL, SITE_DOMAIN, SITE_URL } from "@/data/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n";

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

export default function About() {
  const { t, locale } = useI18n();
  const reduced = useReducedMotion();
  const statementRef = useRef<HTMLParagraphElement>(null);

  const tokens = useMemo(() => {
    const out: { word: string; accent: boolean }[] = [];
    for (const part of t.about.statementParts) {
      const split = part.text.trim().split(/\s+/).filter(Boolean);
      for (const word of split) {
        out.push({ word, accent: !!part.accent });
      }
    }
    return out;
  }, [t.about.statementParts]);

  const [litCount, setLitCount] = useState(() => (reduced ? tokens.length : 0));

  useEffect(() => {
    if (reduced) {
      setLitCount(tokens.length);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = statementRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.42;
      const progress = Math.min(
        1,
        Math.max(0, (start - r.top) / Math.max(1, start - end + r.height)),
      );
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const next = atBottom ? tokens.length : Math.round(progress * tokens.length);
      setLitCount((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, tokens.length]);

  return (
    <section id="about" className="section section-rule">
      <div className="wrap">
        {/* Scroll-Scrubbed Word-Highlight Editorial Moment (tasteskill assets/moments/word-highlight) */}
        <div className="py-4 sm:py-8">
          <div className="eyebrow">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>{locale === "vi" ? "TƯ DUY KỸ THUẬT" : "ENGINEERING APPROACH"}</span>
          </div>

          <p
            ref={statementRef}
            className="mt-5 max-w-[28ch] font-display text-[clamp(1.65rem,3.15vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.03em]"
          >
            {tokens.map((tok, idx) => {
              const on = reduced || idx < litCount;
              return (
                <span key={`${tok.word}-${idx}`}>
                  <span
                    className="transition-colors duration-150"
                    style={{
                      color: on
                        ? tok.accent
                          ? "var(--accent)"
                          : "var(--ink)"
                        : "color-mix(in oklab, var(--ink) 24%, transparent)",
                    }}
                  >
                    {tok.word}
                  </span>
                  {idx < tokens.length - 1 ? " " : ""}
                </span>
              );
            })}
          </p>
        </div>

        {/* Profile & Production Stack Specification Split */}
        <div className="mt-14 grid gap-10 border-t border-[var(--line)] pt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 cols: Real 4:5 Portrait + 1-Page A4 CV Download */}
          <div className="lg:col-span-4">
            <div className="media-frame aspect-[4/5] overflow-hidden rounded-[20px] border border-[var(--line)]">
              <img
                src="/images/thanhbt-portrait.jpg"
                alt={t.about.portraitAlt}
                loading="lazy"
                decoding="async"
                width={1080}
                height={1485}
                className="media-zoom h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-5 rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[12px] text-[var(--muted)]">
                <span>CV · PDF · A4</span>
                <span className="text-[var(--accent)]">{locale.toUpperCase()}</span>
              </div>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                {t.cv.cardNote}
              </p>
              <a href={t.cv.href} download={t.cv.filename} className="btn-ink mt-4 w-full">
                <DownloadIcon />
                <span>{t.cv.downloadCta}</span>
              </a>
            </div>
          </div>

          {/* Right 8 cols: Biography, Unboxed Facts & 7-Row Hairline Stack Specification */}
          <div className="lg:col-span-8">
            <h2 className="h2-runon">
              {t.about.heading} <span className="muted">{t.about.headingMuted}</span>
            </h2>

            <div className="mt-6 max-w-[65ch] space-y-4 text-[16px] leading-[1.68] text-[var(--ink-2)]">
              <p className="m-0">{t.about.p1}</p>
              <p className="m-0">{t.about.p2}</p>
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-[var(--line)] py-5 sm:grid-cols-2">
              {t.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-[var(--muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[var(--ink)]">{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-[var(--muted)]">
                  {t.about.websiteLabel} / {t.about.emailLabel}
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13.5px]">
                  <a
                    href={SITE_URL}
                    className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {SITE_DOMAIN}
                  </a>
                  <span className="text-[var(--muted)]" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-medium text-[var(--accent)] hover:underline"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
            </dl>

            {/* 7-Row 1px Hairline Technical Stack Ledger */}
            <div className="mt-10">
              <h3 className="mb-3 font-mono text-[12.5px] font-medium uppercase tracking-[0.04em] text-[var(--muted)]">
                {t.about.stackHeading}
              </h3>
              <div className="rows">
                {t.about.groups.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-3 border-b border-[var(--line)] py-3.5 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="pt-1 text-[13.5px] font-medium text-[var(--muted)] sm:col-span-3">
                      {group.label}
                    </div>
                    <ul className="flex flex-wrap gap-1.5 sm:col-span-9">
                      {group.items.map((item) => (
                        <li key={item} className="chip">
                          <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
