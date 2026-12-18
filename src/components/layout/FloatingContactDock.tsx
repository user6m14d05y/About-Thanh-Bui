import { useEffect, useState } from "react";
import SocialIcon from "@/components/icons/SocialIcon";
import { EMAIL, socials } from "@/data/profile";
import { useI18n } from "@/i18n";

const FEATURED_SOCIALS = ["GitHub", "LinkedIn", "Facebook"] as const;

export default function FloatingContactDock() {
  const { t, locale } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.getElementById("home");
      if (hero) {
        setVisible(hero.getBoundingClientRect().bottom <= 80);
      } else {
        setVisible(window.scrollY > 420);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const quickSocials = socials.filter((s) =>
    (FEATURED_SOCIALS as readonly string[]).includes(s.name),
  );

  return (
    <aside
      data-testid="floating-contact-dock"
      data-visible={visible ? "true" : "false"}
      aria-label={locale === "vi" ? "Liên hệ nhanh" : "Quick contact"}
      aria-hidden={!visible}
      style={{
        background: "color-mix(in oklab, var(--card) 92%, transparent)",
      }}
      className={`fixed bottom-4 right-4 z-40 flex flex-col items-center gap-1.5 rounded-[16px] border border-[var(--line-strong)] p-1.5 shadow-[0_18px_42px_-14px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-200 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Direct Email */}
      <a
        href={`mailto:${EMAIL}`}
        tabIndex={visible ? 0 : -1}
        aria-label={EMAIL}
        title={EMAIL}
        className="group relative inline-flex h-10 w-10 items-center justify-center rounded-[11px] text-[var(--ink)] transition-colors hover:bg-[var(--bg-elev)] hover:text-[var(--accent)]"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-[8px] border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 font-mono text-[12px] font-medium text-[var(--ink)] shadow-sm group-hover:block group-focus-visible:block">
          {EMAIL}
        </span>
      </a>

      {/* GitHub, LinkedIn, Facebook */}
      {quickSocials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          aria-label={`${s.name} ${t.contact.opensNewTab}`}
          title={s.name}
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-[11px] text-[var(--ink)] transition-colors hover:bg-[var(--bg-elev)] hover:text-[var(--accent)]"
        >
          <SocialIcon name={s.name} size={16} />
          <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-[8px] border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-[12px] font-medium text-[var(--ink)] shadow-sm group-hover:block group-focus-visible:block">
            {s.name}
          </span>
        </a>
      ))}

      <span aria-hidden="true" className="my-0.5 h-px w-6 bg-[var(--line)]" />

      {/* 1-Click CV PDF Download */}
      <a
        href={t.cv.href}
        download={t.cv.filename}
        tabIndex={visible ? 0 : -1}
        aria-label={t.cv.downloadCta}
        title={t.cv.downloadCta}
        className="group relative inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-[var(--action)] text-[var(--action-ink)] transition-transform hover:-translate-y-0.5"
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
          <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
        <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-[8px] border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-[12px] font-medium text-[var(--ink)] shadow-sm group-hover:block group-focus-visible:block">
          {t.cv.downloadCta}
        </span>
      </a>
    </aside>
  );
}
