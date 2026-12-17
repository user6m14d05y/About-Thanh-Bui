import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { SITE_DOMAIN, type LayerId } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/i18n";

const StackScene = lazy(() => import("@/components/three/StackScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** CSS-only stack: instant first paint and graceful fallback without WebGL. */
function StillStack() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div style={{ transform: "rotateX(58deg) rotateZ(-45deg)", transformStyle: "preserve-3d" }}>
        {[3, 2, 1, 0].map((i) => (
          <div
            key={i}
            className="still-layer absolute -left-[104px] -top-[72px] h-[144px] w-[208px] rounded-[6px] border border-[var(--ink)] bg-[var(--surface)] opacity-90 sm:-left-[120px] sm:-top-[82px] sm:h-[164px] sm:w-[240px]"
            style={{ ["--i" as string]: 3 - i }}
          />
        ))}
      </div>
    </div>
  );
}

const ticksX = ["A", "B", "C", "D", "E", "F"];

export default function Hero() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState(false);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState<LayerId | null>(null);
  const [pinned, setPinned] = useState<LayerId | null>("ui");

  useEffect(() => setWebgl(hasWebGL()), []);
  const onReady = useCallback(() => setReady(true), []);

  const active = hovered ?? pinned;

  const onToggle = useCallback((id: LayerId) => {
    setPinned((prev) => (prev === id ? null : id));
  }, []);

  const activeLayer = t.layers.find((l) => l.id === active) ?? t.layers[0];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      data-enter=""
      className="relative flex min-h-[100svh] items-center pb-12 pt-[calc(var(--nav-h)+28px)] lg:py-[calc(var(--nav-h)+24px)]"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
        {/* Left column: identity, category h1, 2 primary actions, hard facts */}
        <div className="grid gap-6 lg:col-span-5">
          <div
            className="hero-enter flex flex-wrap items-center gap-2"
            style={{ ["--enter-delay" as string]: "0ms" }}
          >
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--ink)] sm:rounded-full">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span translate="no" className="font-semibold text-[var(--accent)]">
                {SITE_DOMAIN}
              </span>
              <span aria-hidden="true" className="text-[var(--line-strong)]">
                /
              </span>
              <span>{t.hero.statusBadge}</span>
            </span>
          </div>

          <div className="hero-enter grid gap-4" style={{ ["--enter-delay" as string]: "60ms" }}>
            <h1
              id="hero-title"
              className="text-[clamp(2.1rem,3.4vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ink)]"
            >
              {t.hero.headline}
            </h1>
            <p className="max-w-[52ch] text-[16.5px] leading-[1.68] text-[var(--ink-2)] sm:text-[17px]">
              <strong className="font-semibold text-[var(--ink)]">
                {t.hero.introPrefix} (<span translate="no">{t.brand.handle}</span>)
              </strong>{" "}
              — {t.hero.summary}
            </p>
          </div>

          {/* Strict 2-button hero action row: View Projects + Download CV (PDF) */}
          <div
            className="hero-enter flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ ["--enter-delay" as string]: "120ms" }}
          >
            <a href="#projects" className="btn btn-primary w-full sm:w-auto">
              <span>{t.hero.viewProjectsCta}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
            <a
              href={t.cv.href}
              download={t.cv.filename}
              className="btn btn-outline w-full sm:w-auto"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0-4-4m4 4 4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
              <span>{t.cv.downloadCta}</span>
            </a>
          </div>

          {/* First-screen hard facts */}
          <dl
            className="hero-enter grid grid-cols-1 gap-3 border-t border-[var(--line)] pt-5 min-[460px]:grid-cols-3"
            style={{ ["--enter-delay" as string]: "170ms" }}
          >
            {t.hero.facts.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="text-[13px] font-medium text-[var(--ink-2)]">{f.label}</dt>
                <dd className="tabular mt-0.5 text-[15px] font-semibold text-[var(--ink)]">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column: interactive 4-layer software blueprint & stack inspector */}
        <div
          className="hero-enter panel overflow-hidden shadow-[var(--shadow-sm)] lg:col-span-7"
          style={{ ["--enter-delay" as string]: "100ms" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-4 py-3 sm:px-5">
            <div>
              <p className="font-display text-[15px] font-semibold text-[var(--ink)]">
                {t.hero.diagramTitle}
              </p>
              <p className="text-[13px] text-[var(--ink-2)]">{t.hero.diagramHint}</p>
            </div>
            <div
              aria-hidden="true"
              className="tabular hidden items-center gap-2 text-[11.5px] font-medium text-[var(--ink-2)] sm:flex"
            >
              {ticksX.map((tick) => (
                <span
                  key={tick}
                  className="rounded border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5"
                >
                  {tick}
                </span>
              ))}
            </div>
          </div>

          <div className="sheet-grid relative h-[260px] bg-[var(--bg)] sm:h-[300px] lg:h-[320px]">
            <div style={{ opacity: ready ? 0 : 1, transition: "opacity 0.35s ease" }}>
              <StillStack />
            </div>
            {webgl ? (
              <div
                className="absolute inset-0"
                style={{ opacity: ready ? 1 : 0, transition: "opacity 0.35s ease" }}
              >
                <Suspense fallback={null}>
                  <StackScene
                    theme={theme}
                    reduced={reduced}
                    layers={t.layers}
                    active={active}
                    onActive={setHovered}
                    onToggle={onToggle}
                    onReady={onReady}
                  />
                </Suspense>
              </div>
            ) : null}

            {/* Active layer live readout badge inside stage corner */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 sm:left-4 sm:right-4">
              <span className="inline-flex max-w-full items-center gap-2 truncate rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[13px] shadow-[var(--shadow-sm)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <strong className="font-semibold text-[var(--ink)]">{activeLayer.name}:</strong>
                <span className="truncate text-[var(--ink-2)]">
                  {t.hero.usedInPrefix} {activeLayer.usedIn.join(", ")}
                </span>
              </span>
            </div>
          </div>

          <ul
            className="grid grid-cols-1 gap-2 border-t border-[var(--line)] bg-[var(--surface)] p-3 min-[480px]:grid-cols-2 sm:p-4"
            aria-label={t.hero.layersAria}
          >
            {t.layers.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    aria-pressed={pinned === l.id}
                    onMouseEnter={() => setHovered(l.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(l.id)}
                    onBlur={() => setHovered(null)}
                    onClick={() => onToggle(l.id)}
                    className="flex min-h-[60px] w-full flex-col justify-center rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-left transition-colors"
                    style={{
                      background: on ? "var(--accent-soft)" : "var(--bg)",
                      borderColor: on ? "var(--accent)" : "var(--line)",
                    }}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-[14.5px] font-semibold text-[var(--ink)]">
                        {l.name}
                      </span>
                      <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                        {l.tech.split(", ").map((techName) => (
                          <TechIcon
                            key={techName}
                            name={techName}
                            className="h-[14px] w-[14px] shrink-0"
                          />
                        ))}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[13px] text-[var(--ink-2)]">
                      {l.tech}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
