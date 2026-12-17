import { useEffect, useRef, useState } from "react";
import { navIds } from "@/data/profile";
import { useI18n } from "@/i18n";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const { t } = useI18n();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const ids = ["home", ...navIds];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="absolute left-3 top-3 z-[60] -translate-y-[200%] rounded-md bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)] transition-transform focus:translate-y-0"
      >
        {t.nav.skipToMain}
      </a>
      <div
        className={`relative border-b border-[var(--line)] ${
          open
            ? "bg-[var(--bg)]"
            : "bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-md"
        }`}
      >
        <span
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[var(--accent)]"
        />
        <nav
          aria-label={t.nav.mainNavAria}
          className="wrap flex h-[var(--nav-h)] items-center justify-between gap-3"
        >
          <a
            href="#home"
            className="font-display flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] sm:text-[19px]"
          >
            {t.brand.name}
            <span className="text-[13.5px] font-medium text-[var(--ink-2)] sm:text-[15px]">
              ({t.brand.nickname})
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navIds.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative inline-flex min-h-[44px] items-center px-3.5 text-[15px] font-medium transition-colors ${
                      isActive ? "text-[var(--ink)]" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t.nav.links[id]}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-2 h-0.5 origin-left rounded-full bg-[var(--accent)] transition-transform duration-300"
                      style={{ transform: isActive ? "scaleX(1)" : "scaleX(0)" }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <LangToggle />
            <ThemeToggle />
            <a href="#contact" className="btn btn-primary hidden min-h-[42px] px-5 sm:inline-flex">
              {t.nav.contactCta}
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--surface-2)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              <svg
                width="22"
                height="22"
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
        </nav>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 overflow-y-auto overscroll-contain bg-[var(--bg)] lg:hidden"
        >
          <ul className="wrap flex flex-col py-4">
            {navIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`font-display flex min-h-[60px] items-center border-b border-[var(--line)] text-[28px] font-semibold ${
                    active === id ? "text-[var(--accent)]" : ""
                  }`}
                >
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {t.nav.contactCta}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
