import { useI18n, type Locale } from "@/i18n";

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
];

export default function LangToggle() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.langGroupAria}
      translate="no"
      className="inline-flex h-9 shrink-0 items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-0.5 sm:h-10"
    >
      {OPTIONS.map((opt) => {
        const active = locale === opt.code;
        const ariaLabel = opt.code === "vi" ? t.nav.switchToVi : t.nav.switchToEn;
        return (
          <button
            key={opt.code}
            type="button"
            aria-pressed={active}
            aria-label={ariaLabel}
            onClick={() => setLocale(opt.code)}
            className={`inline-flex h-[30px] min-w-[30px] items-center justify-center rounded-full px-2 text-[12px] font-semibold tracking-[0.02em] transition-colors sm:h-[34px] sm:min-w-[34px] sm:px-2.5 sm:text-[12.5px] ${
              active
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "text-[var(--ink-2)] hover:text-[var(--ink)]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
