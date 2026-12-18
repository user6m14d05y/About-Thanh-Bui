import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n";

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

export default function Hero() {
  const { t, locale } = useI18n();
  const reduced = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const img = imgRef.current;
    const glare = glareRef.current;
    const ring = ringRef.current;

    if (!stage || !card || !img) return;
    if (reduced) {
      card.style.transform = "";
      img.style.transform = "";
      if (ring) ring.style.transform = "";
      if (glare) glare.style.opacity = "0";
      return;
    }

    let rafId = 0;
    const target = { tx: 0, ty: 0, rx: 0, ry: 0, ix: 0, iy: 0, gx: 50, gy: 30, go: 0, s: 1 };
    const cur = { tx: 0, ty: 0, rx: 0, ry: 0, ix: 0, iy: 0, gx: 50, gy: 30, go: 0, s: 1 };

    const tick = () => {
      rafId = 0;
      const ease = 0.13;
      cur.tx += (target.tx - cur.tx) * ease;
      cur.ty += (target.ty - cur.ty) * ease;
      cur.rx += (target.rx - cur.rx) * ease;
      cur.ry += (target.ry - cur.ry) * ease;
      cur.ix += (target.ix - cur.ix) * ease;
      cur.iy += (target.iy - cur.iy) * ease;
      cur.gx += (target.gx - cur.gx) * ease;
      cur.gy += (target.gy - cur.gy) * ease;
      cur.go += (target.go - cur.go) * ease;
      cur.s += (target.s - cur.s) * ease;

      card.style.transform = `perspective(920px) translate3d(${cur.tx.toFixed(2)}px, ${cur.ty.toFixed(2)}px, 0) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg) scale(${cur.s.toFixed(4)})`;
      img.style.transform = `scale(1.09) translate3d(${cur.ix.toFixed(2)}px, ${cur.iy.toFixed(2)}px, 0)`;

      if (ring) {
        ring.style.transform = `translate3d(${(cur.tx * 0.55).toFixed(2)}px, ${(cur.ty * 0.55).toFixed(2)}px, 0)`;
      }

      if (glare) {
        glare.style.opacity = cur.go.toFixed(3);
        glare.style.background = `radial-gradient(circle at ${cur.gx.toFixed(1)}% ${cur.gy.toFixed(1)}%, rgba(255,255,255,0.34), rgba(255,255,255,0.06) 44%, transparent 72%)`;
      }

      const moving =
        Math.abs(target.tx - cur.tx) > 0.04 ||
        Math.abs(target.ty - cur.ty) > 0.04 ||
        Math.abs(target.rx - cur.rx) > 0.04 ||
        Math.abs(target.ry - cur.ry) > 0.04 ||
        Math.abs(target.s - cur.s) > 0.0005 ||
        Math.abs(target.go - cur.go) > 0.005;

      if (moving) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const cr = card.getBoundingClientRect();
      const cx = cr.left + cr.width / 2;
      const cy = cr.top + cr.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 440;

      if (dist > radius) {
        target.tx = 0;
        target.ty = 0;
        target.rx = 0;
        target.ry = 0;
        target.ix = 0;
        target.iy = 0;
        target.go = 0;
        target.s = 1;
        schedule();
        return;
      }

      const pull = 1 - Math.min(1, dist / radius) * 0.45;
      const nx = Math.max(-1, Math.min(1, dx / (cr.width * 1.15)));
      const ny = Math.max(-1, Math.min(1, dy / (cr.height * 1.15)));
      const overCard =
        e.clientX >= cr.left - 16 &&
        e.clientX <= cr.right + 16 &&
        e.clientY >= cr.top - 16 &&
        e.clientY <= cr.bottom + 16;

      target.tx = nx * 24 * pull;
      target.ty = ny * 18 * pull;
      target.ry = nx * 12 * pull;
      target.rx = -ny * 10 * pull;
      target.ix = -nx * 7 * pull;
      target.iy = -ny * 6 * pull;
      target.gx = Math.max(0, Math.min(100, ((e.clientX - cr.left) / cr.width) * 100));
      target.gy = Math.max(0, Math.min(100, ((e.clientY - cr.top) / cr.height) * 100));
      target.go = overCard ? 0.92 : 0.45 * pull;
      target.s = overCard ? 1.035 : 1 + 0.012 * pull;
      schedule();
    };

    const onPointerLeave = () => {
      target.tx = 0;
      target.ty = 0;
      target.rx = 0;
      target.ry = 0;
      target.ix = 0;
      target.iy = 0;
      target.go = 0;
      target.s = 1;
      schedule();
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  const words = t.hero.headline.trim().split(/\s+/);

  return (
    <section
      id="home"
      ref={stageRef}
      className="relative pt-[calc(var(--nav-h)+clamp(32px,5vh,58px))] pb-[clamp(56px,7.5vh,96px)]"
    >
      <div className="wrap flex flex-col items-center text-center">
        {/* Centered Magnetic Cursor-Following Avatar Stage */}
        <div
          className="hero-enter flex flex-col items-center"
          style={{ "--enter-delay": "0ms" } as CSSProperties}
        >
          <div className="relative">
            {/* Tight offset halo ring hugging only the avatar frame at 0.55x parallax */}
            <div
              ref={ringRef}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-[34px] border border-[var(--line)] opacity-80 will-change-transform"
            />

            <div
              ref={cardRef}
              data-testid="hero-magnetic-avatar"
              className="relative h-[196px] w-[176px] cursor-pointer overflow-hidden rounded-[28px] border border-[var(--line-strong)] bg-[var(--card)] p-1.5 shadow-[0_22px_50px_-20px_rgba(15,15,14,0.34)] will-change-transform sm:h-[224px] sm:w-[200px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[var(--bg-elev)]">
                <img
                  ref={imgRef}
                  src="/images/thanhbt-avatar-hero.jpg"
                  alt={t.about.portraitAlt}
                  width={680}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  className="block h-full w-full select-none object-cover object-center will-change-transform"
                  style={{ transform: "scale(1.09)" }}
                />
                <div
                  ref={glareRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
                />
              </div>
            </div>
          </div>

          {/* Clean architectural identity badge anchored right below avatar */}
          <div className="eyebrow mt-6 justify-center rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 shadow-sm">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span translate="no" className="text-[var(--ink)]">
              {t.brand.domain}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.hero.eyebrow}</span>
          </div>
        </div>

        {/* Centered Display Headline with Word-by-Word Masked Rise */}
        <h1
          key={locale}
          className="mt-6 max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.036em] text-[var(--ink)]"
        >
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`}>
              <span className="word-mask">
                <span
                  className="word-rise"
                  style={{ "--w-delay": `${50 + idx * 28}ms` } as CSSProperties}
                >
                  {word}
                </span>
              </span>
              {idx < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        <p
          className="hero-enter mt-5 max-w-[56ch] text-[16.5px] leading-[1.65] text-[var(--ink-2)] sm:text-[17.5px]"
          style={{ "--enter-delay": "180ms" } as CSSProperties}
        >
          {t.hero.lead}
        </p>

        <div
          className="hero-enter mt-7 flex flex-wrap items-center justify-center gap-3"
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

        {/* Centered Unboxed Proof Strip */}
        <dl
          className="hero-enter mt-11 grid w-full max-w-[680px] grid-cols-3 gap-4 border-t border-[var(--line)] pt-6 sm:gap-8"
          style={{ "--enter-delay": "300ms" } as CSSProperties}
        >
          {t.hero.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col items-center">
              <dd className="tabular text-[26px] font-medium leading-none tracking-[-0.035em] text-[var(--ink)] sm:text-[32px]">
                {fact.value}
              </dd>
              <dt className="mt-2 max-w-[18ch] text-[12.5px] leading-[1.4] text-[var(--muted)] sm:text-[13px]">
                {fact.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
