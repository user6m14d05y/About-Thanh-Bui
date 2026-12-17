import { useEffect, useRef, useState } from "react";
import { navIds } from "@/data/profile";
import { useI18n } from "@/i18n";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";

export function BrandMark({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="7" fill="var(--ink)" />
      <path d="M16 7.2L24.8 11.4L16 15.6L7.2 11.4L16 7.2Z" fill="var(--accent)" />
      <path
        d="M7.5 16L16 20.1L24.5 16"
        stroke="var(--bg)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 20.5L16 24.6L24.5 20.5"
        stroke="var(--bg)"
        strokeOpacity="0.58"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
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
      <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

export default function Nav() {
  const { t } = useI18n();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const ids = ["home", ...navIds];
    const updateScrollState = () => {
      raf = 0;
      const bar = progressRef.current;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) {
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (max > 0 && window.scrollY >= max - 40) {
        setActive(navIds[navIds.length - 1]);
        return;
      }

      const triggerY = window.innerHeight * 0.34;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScrollState);
    };
    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="wrap relative flex h-[var(--nav-h)] items-center justify-between gap-2">
        <a
          href="#main"
          className="absolute left-0 top-2 z-[60] -translate-y-[220%] rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 py-2.5 text-[14.5px] font-semibold text-[var(--on-accent)] transition-transform focus:translate-y-0"
        >
          {t.nav.skipToMain}
        </a>

        <a
          href="#home"
          translate="no"
          className="font-display inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[18px] font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-[19px]"
        >
          <BrandMark />
          <span>{t.brand.handle}</span>
          <span className="hidden rounded-[5px] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[12px] font-medium text-[var(--accent)] min-[380px]:inline">
            .cv
          </span>
        </a>

        <nav aria-label={t.nav.mainNavAria} className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {navIds.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap px-3 text-[15px] font-medium transition-colors xl:px-3.5 ${
                      isActive ? "text-[var(--ink)]" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t.nav.links[id]}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-[var(--accent)] transition-transform duration-200"
                      style={{ transform: isActive ? "scaleX(1)" : "scaleX(0)" }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LangToggle />
          <ThemeToggle />
          <a
            href={t.cv.href}
            download={t.cv.filename}
            className="btn btn-outline hidden min-h-[44px] px-3.5 text-[14.5px] md:inline-flex"
          >
            <DownloadIcon />
            <span>{t.cv.shortLabel}</span>
          </a>
          <a
            href="#contact"
            className="btn btn-primary hidden min-h-[44px] px-4 text-[14.5px] sm:inline-flex"
          >
            {t.nav.contactCta}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-2)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <span
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[var(--accent)]"
      />

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 overflow-y-auto overscroll-contain border-t border-[var(--line)] bg-[var(--bg)] lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between py-6">
            <ul className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
              {navIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`font-display flex min-h-[56px] items-center justify-between text-[22px] font-semibold tracking-[-0.02em] ${
                      active === id ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                  >
                    <span>{t.nav.links[id]}</span>
                    <span aria-hidden="true" className="text-[16px] text-[var(--ink-2)]">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3">
              <a
                href={t.cv.href}
                download={t.cv.filename}
                onClick={() => setOpen(false)}
                className="btn btn-outline w-full"
              >
                <DownloadIcon />
                <span>{t.cv.downloadCta}</span>
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {t.nav.contactCta}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
