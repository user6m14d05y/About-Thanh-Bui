import { useEffect, useState } from "react";
import { navIds } from "@/data/profile";
import { useI18n } from "@/i18n";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";

export function BrandMark({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="7" fill="var(--ink)" />
      <path d="M16 7.4L24.6 11.5L16 15.6L7.4 11.5L16 7.4Z" fill="var(--bg)" />
      <path
        d="M7.6 16.2L16 20.2L24.4 16.2"
        stroke="var(--bg)"
        strokeOpacity="0.78"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 20.6L16 24.6L24.4 20.6"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

export default function Nav() {
  const { t } = useI18n();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const ids = ["home", ...navIds];
    const updateScrollState = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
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
          className="absolute left-0 top-2 z-[60] -translate-y-[220%] rounded-[var(--radius-sm)] bg-[var(--action)] px-4 py-2.5 text-[14px] font-medium text-[var(--action-ink)] transition-transform focus:translate-y-0"
        >
          {t.nav.skipToMain}
        </a>

        <a
          href="#home"
          translate="no"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap text-[17px] font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-[18px]"
        >
          <BrandMark className="h-[22px] w-[22px] shrink-0 sm:h-6 sm:w-6" />
          <span>{t.brand.handle}</span>
          <span className="hidden font-mono text-[12.5px] font-normal tracking-normal text-[var(--muted)] min-[380px]:inline">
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
                    className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-[14.5px] font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--bg-elev)] text-[var(--ink)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      />
                    ) : null}
                    <span>{t.nav.links[id]}</span>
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
            className="btn-tonal hidden !min-h-[40px] !px-3.5 !text-[13.5px] md:inline-flex"
          >
            <DownloadIcon />
            <span>{t.cv.shortLabel}</span>
          </a>
          <a
            href="#contact"
            className="btn-ink hidden !min-h-[40px] !px-4 !text-[13.5px] sm:inline-flex"
          >
            {t.nav.contactCta}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--bg-elev)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 overflow-y-auto overscroll-contain border-t border-[var(--line)] bg-[var(--bg)] lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between py-6">
            <ul className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
              {navIds.map((id, idx) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[56px] items-center justify-between text-[22px] font-medium tracking-[-0.03em] ${
                      active === id ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-[var(--muted)]">0{idx + 1}</span>
                      <span>{t.nav.links[id]}</span>
                    </span>
                    <span aria-hidden="true" className="text-[16px] text-[var(--muted)]">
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
                className="btn-tonal w-full"
              >
                <DownloadIcon />
                <span>{t.cv.downloadCta}</span>
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-ink w-full">
                {t.nav.contactCta}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
