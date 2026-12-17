import SocialIcon from "@/components/icons/SocialIcon";
import { EMAIL, navIds, SITE_DOMAIN, socials } from "@/data/profile";
import { useI18n } from "@/i18n";
import { BrandMark } from "./Nav";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#home"
              translate="no"
              className="font-display inline-flex min-h-[44px] items-center gap-2 text-[20px] font-semibold tracking-[-0.025em] text-[var(--ink)]"
            >
              <BrandMark className="h-7 w-7 shrink-0" />
              <span>{t.brand.handle}</span>
              <span className="rounded-[5px] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[12px] font-medium text-[var(--accent)]">
                .cv
              </span>
            </a>
            <p className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-[var(--ink-2)]">
              {t.footer.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.contact.socialsAria}>
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">{t.footer.navHeading}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                {navIds.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="inline-flex min-h-[44px] items-center text-[15px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                    >
                      {t.nav.links[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                {t.footer.resourcesHeading}
              </h3>
              <ul className="mt-3 grid gap-1">
                <li>
                  <a
                    href={t.cv.href}
                    download={t.cv.filename}
                    className="link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium"
                  >
                    <span>{t.cv.downloadCta}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    translate="no"
                    className="inline-flex min-h-[44px] items-center text-[15px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="#home"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    <span>{t.footer.backToTop}</span>
                    <span aria-hidden="true">↑</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-[13.5px] text-[var(--ink-2)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular">
            © {new Date().getFullYear()} <span translate="no">{t.brand.handle}</span> (
            {t.brand.fullName}) · <span translate="no">{SITE_DOMAIN}</span>
          </p>
          <p>{t.footer.trademarkNote}</p>
        </div>
      </div>
    </footer>
  );
}
