import { Suspense, lazy, useEffect, useState, type CSSProperties } from "react";
import type { LayerId } from "@/data/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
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

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="m-arrow"
    >
      <path d="M3.25 8h9.5M8.75 4l4 4-4 4" />
    </svg>
  );
}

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

function IsometricStandIn({ active }: { active: LayerId | null }) {
  const ids: LayerId[] = ["ui", "api", "data", "infra"];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center pb-16 pt-10"
    >
      <svg viewBox="0 0 360 280" className="h-full max-h-[290px] w-full max-w-[360px]">
        {ids
          .slice()
          .reverse()
          .map((id) => {
            const idx = ids.indexOf(id);
            const y = 52 + idx * 46 - (active === id ? 6 : 0);
            const isSelected = active === id;
            return (
              <g key={id} transform={`translate(180, ${y})`}>
                <polygon
                  points="0,-38 118,14 0,66 -118,14"
                  fill={isSelected ? "var(--accent)" : "var(--card)"}
                  fillOpacity={isSelected ? "0.95" : "0.9"}
                  stroke={isSelected ? "var(--accent-ink)" : "var(--ink)"}
                  strokeOpacity={isSelected ? "0.7" : "0.45"}
                  strokeWidth="1.4"
                />
                <polyline
                  points="-118,14 0,66 118,14"
                  fill="none"
                  stroke="var(--ink)"
                  strokeOpacity="0.28"
                  strokeWidth="3"
                />
              </g>
            );
          })}
      </svg>
    </div>
  );
}

export default function Hero() {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<LayerId | null>(null);
  const [pinned, setPinned] = useState<LayerId | null>("api");
  const [canWebGL, setCanWebGL] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    setCanWebGL(hasWebGL());
  }, []);

  const activeId = hovered ?? pinned ?? "api";
  const activeLayer = t.layers.find((l) => l.id === activeId) ?? t.layers[1];
  const togglePin = (id: LayerId) => setPinned((cur) => (cur === id ? null : id));

  const words = t.hero.headline.trim().split(/\s+/);
  const fxPalette =
    theme === "dark"
      ? '{"bg":"#131920","surface":"#212c36","accent":"#2f8f68"}'
      : '{"bg":"#b2bec4","surface":"#dce3e6","accent":"#c49a6c"}';

  return (
    <section
      id="home"
      className="relative pt-[calc(var(--nav-h)+clamp(28px,4.5vh,52px))] pb-[clamp(56px,7vh,92px)]"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 5 cols: Editorial typography, two tactile actions, unboxed proof figures */}
        <div className="lg:col-span-5">
          <div className="eyebrow hero-enter" style={{ "--enter-delay": "0ms" } as CSSProperties}>
            <span className="eyebrow-dot" aria-hidden="true" />
            <span translate="no">{t.brand.domain}</span>
            <span aria-hidden="true">·</span>
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1
            key={locale}
            className="mt-5 text-[clamp(2.25rem,4.1vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.036em] text-[var(--ink)]"
          >
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="word-mask">
                  <span
                    className="word-rise"
                    style={{ "--w-delay": `${40 + idx * 28}ms` } as CSSProperties}
                  >
                    {word}
                  </span>
                </span>
                {idx < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p
            className="hero-enter mt-5 max-w-[46ch] text-[16.5px] leading-[1.64] text-[var(--ink-2)] sm:text-[17.5px]"
            style={{ "--enter-delay": "180ms" } as CSSProperties}
          >
            {t.hero.lead}
          </p>

          <div
            className="hero-enter mt-7 flex flex-wrap items-center gap-3"
            style={{ "--enter-delay": "240ms" } as CSSProperties}
          >
            <a href="#projects" className="btn-ink">
              <span>{t.hero.viewProjectsCta}</span>
              <ArrowRightIcon />
            </a>
            <a href={t.cv.href} download={t.cv.filename} className="btn-tonal">
              <DownloadIcon />
              <span>{t.cv.downloadCta}</span>
            </a>
          </div>

          <dl
            className="hero-enter mt-10 grid grid-cols-3 gap-4 border-t border-[var(--line)] pt-6 sm:gap-6"
            style={{ "--enter-delay": "300ms" } as CSSProperties}
          >
            {t.hero.facts.map((fact) => (
              <div key={fact.label}>
                <dd className="tabular text-[28px] font-medium leading-none tracking-[-0.035em] text-[var(--ink)] sm:text-[32px]">
                  {fact.value}
                </dd>
                <dt className="mt-2 text-[13px] leading-[1.4] text-[var(--muted)]">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right 7 cols: Lit WebGL painted studio stage + interactive 3D architecture stack */}
        <div
          className="hero-enter lg:col-span-7"
          style={{ "--enter-delay": "140ms" } as CSSProperties}
        >
          <div
            data-fx="painterly-landscape"
            data-fx-palette={fxPalette}
            style={{
              backgroundColor: theme === "dark" ? "#151c24" : "#b8c3c8",
            }}
            className="relative isolate flex min-h-[450px] flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--line)] p-3.5 sm:min-h-[536px] sm:p-5"
          >
            {/* Top floating studio coordinate bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-1">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[12px] font-medium ${
                  theme === "dark" ? "bg-black/35 text-[#f2f2ef]" : "bg-white/75 text-[#0f0f0e]"
                } backdrop-blur-md`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>01—04 · {t.hero.stageTitle}</span>
              </span>
              <span
                className={`hidden rounded-full px-3 py-1 text-[12.5px] sm:inline-block ${
                  theme === "dark" ? "bg-black/30 text-[#d1d5db]" : "bg-white/70 text-[#2c2c29]"
                } backdrop-blur-md`}
              >
                {t.hero.stageSub}
              </span>
            </div>

            {/* Center 3D Orthographic Stack */}
            <div className="relative my-auto h-[270px] w-full sm:h-[325px]">
              {!sceneReady ? <IsometricStandIn active={activeId} /> : null}
              {canWebGL ? (
                <Suspense fallback={null}>
                  <StackScene
                    theme={theme}
                    reduced={reduced}
                    layers={t.layers}
                    active={activeId}
                    onActive={setHovered}
                    onToggle={togglePin}
                    onReady={() => setSceneReady(true)}
                  />
                </Suspense>
              ) : null}
            </div>

            {/* Bottom floating layer selector dock */}
            <div
              style={{ background: "color-mix(in oklab, var(--card) 94%, transparent)" }}
              className="relative z-10 rounded-[14px] border border-[var(--line)] p-2.5 shadow-sm backdrop-blur-md"
            >
              <div
                role="group"
                aria-label={t.hero.layersAria}
                className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
              >
                {t.layers.map((layer) => {
                  const selected = activeId === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      aria-pressed={pinned === layer.id}
                      onMouseEnter={() => setHovered(layer.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(layer.id)}
                      onBlur={() => setHovered(null)}
                      onClick={() => togglePin(layer.id)}
                      className={`flex min-h-[44px] flex-col justify-center rounded-[10px] px-2.5 py-1.5 text-left transition-colors ${
                        selected
                          ? "bg-[var(--action)] text-[var(--action-ink)]"
                          : "bg-transparent text-[var(--ink)] hover:bg-[var(--bg-elev)]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] ${
                          selected ? "opacity-75" : "text-[var(--muted)]"
                        }`}
                      >
                        {layer.code}
                      </span>
                      <span className="truncate text-[13px] font-medium leading-tight">
                        {layer.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--line)] px-1.5 pt-2 text-[12.5px]">
                <span className="font-mono text-[var(--ink)]">{activeLayer.tech}</span>
                <span className="text-[var(--muted)]">
                  {t.hero.usedInPrefix}:{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    {activeLayer.usedIn.join(" · ")}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
