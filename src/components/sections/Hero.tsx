import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import type { LayerId } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/i18n";

const StackScene = lazy(() => import("@/components/three/StackScene"));

function useMediaQuery(query: string) {
  const [match, setMatch] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** CSS-only stack: first paint, and the fallback without WebGL. */
function StillStack() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div style={{ transform: "rotateX(58deg) rotateZ(-45deg)", transformStyle: "preserve-3d" }}>
        {[3, 2, 1, 0].map((i) => (
          <div
            key={i}
            className="still-layer absolute -left-[120px] -top-[84px] h-[168px] w-[240px] rounded-[6px] border border-[var(--ink)] bg-[var(--surface)] opacity-90"
            style={{ ["--i" as string]: 3 - i }}
          />
        ))}
      </div>
    </div>
  );
}

const ticksX = ["A", "B", "C", "D", "E", "F", "G", "H"];
const ticksY = ["1", "2", "3", "4"];

export default function Hero() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const [webgl, setWebgl] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<LayerId | null>(null);

  useEffect(() => setWebgl(hasWebGL()), []);
  const onReady = useCallback(() => setReady(true), []);

  const drawing = (
    <>
      <div style={{ opacity: ready ? 0 : 1, transition: "opacity .4s ease" }}>
        <StillStack />
      </div>
      {webgl ? (
        <div
          className="absolute inset-0"
          style={{ opacity: ready ? 1 : 0, transition: "opacity .4s ease" }}
        >
          <Suspense fallback={null}>
            <StackScene
              theme={theme}
              reduced={reduced}
              layers={t.layers}
              usedInPrefix={t.hero.usedInPrefix}
              active={active}
              onActive={setActive}
              showLabels={wide}
              onReady={onReady}
            />
          </Suspense>
        </div>
      ) : null}
    </>
  );

  const titleBlock = (
    <div className="grid gap-6">
      <div>
        <h1
          id="hero-title"
          className="text-[clamp(2.75rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        >
          {t.brand.name} <span className="text-[var(--ink-2)]">({t.brand.nickname})</span>
        </h1>
        <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[var(--ink-2)] sm:text-lg">
          <strong className="font-semibold text-[var(--ink)]">{t.brand.role}.</strong>{" "}
          {t.hero.summary}
        </p>
      </div>
      <dl className="grid grid-cols-2 border-y border-[var(--line)] text-[15px]">
        <div className="border-r border-[var(--line)] py-3 pr-4">
          <dt className="text-[13px] text-[var(--ink-2)]">{t.hero.locationLabel}</dt>
          <dd className="mt-0.5 font-medium">{t.hero.locationValue}</dd>
        </div>
        <div className="py-3 pl-4">
          <dt className="text-[13px] text-[var(--ink-2)]">{t.hero.goalLabel}</dt>
          <dd className="mt-0.5 font-medium">{t.hero.goalValue}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-primary">
          {t.hero.viewProjectsCta}
        </a>
        <a href="#contact" className="btn btn-outline">
          {t.hero.contactCta}
        </a>
      </div>
    </div>
  );

  const hint = (
    <div className="max-w-[34ch]">
      <p className="font-display text-[15px] font-semibold">{t.hero.diagramTitle}</p>
      <p className="mt-1 text-[14px] leading-snug text-[var(--ink-2)]">
        {wide ? t.hero.diagramHintDesktop : t.hero.diagramHintMobile}
      </p>
    </div>
  );

  if (wide) {
    return (
      <section
        id="home"
        aria-labelledby="hero-title"
        className="relative"
        style={{ height: "100svh", minHeight: 700, maxHeight: 1000 }}
      >
        <div className="sheet-grid absolute inset-x-6 bottom-6 top-[calc(var(--nav-h)+16px)] overflow-hidden rounded-[4px] border border-[var(--line)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-around text-[11px] text-[var(--ink-2)]"
          >
            {ticksX.map((tick) => (
              <span key={tick} className="border-x border-transparent px-2 py-1">
                {tick}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex flex-col justify-around text-[11px] text-[var(--ink-2)]"
          >
            {ticksY.map((tick) => (
              <span key={tick} className="px-1.5">
                {tick}
              </span>
            ))}
          </div>

          <div className="absolute left-10 top-10 z-10">{hint}</div>
          <div className="absolute bottom-0 right-0 top-0" style={{ left: "40%" }}>
            {drawing}
          </div>
          <div className="absolute bottom-0 left-0 z-10 w-[min(560px,40%)] border-r border-t border-[var(--line)] bg-[var(--surface)] p-8 xl:p-10">
            {titleBlock}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" aria-labelledby="hero-title" className="pt-[calc(var(--nav-h)+12px)]">
      <div className="wrap overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
        <div className="border-b border-[var(--line)] p-5 sm:p-8">{titleBlock}</div>
        <div className="sheet-grid relative bg-[var(--bg)]">
          <div className="relative z-10 p-5 pb-0">{hint}</div>
          <div className="relative h-[clamp(300px,46vh,440px)]">{drawing}</div>
          <ul className="grid grid-cols-2 gap-2 p-3 pt-0" aria-label={t.hero.layersAria}>
            {t.layers.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(on ? null : l.id)}
                    className="h-full w-full rounded-[10px] border px-3 py-2.5 text-left transition-colors"
                    style={{
                      background: on ? "var(--accent-soft)" : "var(--surface)",
                      borderColor: on ? "var(--accent)" : "var(--line)",
                    }}
                  >
                    <span className="flex items-center justify-between gap-1.5">
                      <span className="block text-[14px] font-semibold">{l.name}</span>
                      <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
                        {l.tech.split(", ").map((techName) => (
                          <TechIcon
                            key={techName}
                            name={techName}
                            className="h-[12.5px] w-[12.5px] shrink-0"
                          />
                        ))}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-snug text-[var(--ink-2)]">
                      {on ? `${t.hero.usedInPrefix}: ${l.usedIn.join(", ")}` : l.tech}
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
