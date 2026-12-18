import { useEffect, useState } from "react";
import { navIds } from "@/data/profile";
import { useI18n } from "@/i18n";
import ThemeToggle from "./ThemeToggle";

export function BrandMark({ className = "h-7 w-7 shrink-0" }: { className?: string }) {
  return (
    <span
      className={`relative inline-block overflow-hidden rounded-full bg-[var(--bg-elev)] ${className}`}
    >
      <img
        src="/images/thanhbt-avatar-sm.jpg"
        alt=""
        width={64}
        height={64}
        decoding="async"
        className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
      />
    </span>
  );
}

export default function Nav() {
  const { t } = useI18n();
  const [active, setActive] = useState("home");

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

  return (
    <header
      style={{
        background: "color-mix(in oklab, var(--bg) 82%, transparent)",
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] backdrop-blur-md"
    >
      <div className="wrap relative flex h-[var(--nav-h)] items-center justify-between gap-3 sm:gap-6">
        <a
          href="#main"
          className="absolute left-0 top-2 z-[60] -translate-y-[220%] rounded-[var(--radius-sm)] bg-[var(--action)] px-4 py-2.5 text-[14px] font-medium text-[var(--action-ink)] transition-transform focus:translate-y-0"
        >
          {t.nav.skipToMain}
        </a>

        <a
          href="#home"
          translate="no"
          className="group inline-flex min-h-[40px] shrink-0 items-center gap-2.5 whitespace-nowrap text-[17px] font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-[18px]"
        >
          <BrandMark className="h-7 w-7 shrink-0 sm:h-[30px] sm:w-[30px]" />
          <span>{t.brand.handle}</span>
          <span className="hidden font-mono text-[12.5px] font-normal tracking-normal text-[var(--muted)] min-[380px]:inline">
            .cv
          </span>
        </a>

        <nav
          aria-label={t.nav.mainNavAria}
          className="min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex items-center gap-4 px-1 sm:gap-6 lg:gap-8">
            {navIds.map((id) => {
              const isActive = active === id;
              return (
                <li key={id} className="shrink-0">
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className="nav-link !text-[13.5px] sm:!text-[14.5px]"
                  >
                    {t.nav.links[id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
