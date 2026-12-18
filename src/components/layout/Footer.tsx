import { EMAIL, GITHUB, SITE_DOMAIN, navIds } from "@/data/profile";
import { useI18n } from "@/i18n";
import LangToggle from "./LangToggle";
import { BrandMark } from "./Nav";
import ThemeToggle from "./ThemeToggle";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative z-10 border-t border-[var(--line)] pt-14 pb-8">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="#home"
              translate="no"
              className="group inline-flex items-center gap-2.5 text-[18px] font-medium tracking-[-0.03em] text-[var(--ink)]"
            >
              <BrandMark className="h-6 w-6 shrink-0" />
              <span>{SITE_DOMAIN}</span>
            </a>
            <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--ink-2)]">
              {t.footer.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <LangToggle />
              <ThemeToggle />
            </div>
            <p className="mt-4 font-mono text-[12.5px] text-[var(--muted)]">
              © {new Date().getFullYear()} {t.brand.fullName} ({t.brand.handle})
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[var(--muted)]">
              {t.footer.navHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-[14.5px]">
              {navIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    {t.nav.links[id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[var(--muted)]">
              {t.footer.resourcesHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-[14.5px]">
              <li>
                <a
                  href={t.cv.href}
                  download={t.cv.filename}
                  className="font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  {t.cv.downloadCta}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  translate="no"
                  className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="inline-flex items-center gap-1 text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                >
                  <span>{t.footer.backToTop}</span>
                  <span aria-hidden="true">↑</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--line)] pt-5 text-[12.5px] text-[var(--muted)]">
          {t.footer.trademarkNote}
        </div>

        {/* Monumental Edge-to-Edge Architectural Wordmark Close */}
        <svg
          viewBox="0 0 1000 156"
          aria-hidden="true"
          className="mt-6 block h-auto w-full select-none"
        >
          <text
            x="500"
            y="128"
            textAnchor="middle"
            textLength="992"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "152px",
              letterSpacing: "-0.04em",
              color: "color-mix(in oklab, var(--ink) 13%, transparent)",
            }}
          >
            thanhbt.cv
          </text>
        </svg>
      </div>
    </footer>
  );
}
