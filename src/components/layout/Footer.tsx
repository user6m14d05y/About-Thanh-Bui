import { useI18n } from "@/i18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-[var(--line)]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-[15px] text-[var(--ink-2)]">
        <p>
          © {new Date().getFullYear()} {t.brand.name} ({t.brand.nickname})
        </p>
        <a href="#home" className="link inline-flex min-h-[44px] items-center font-medium">
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
