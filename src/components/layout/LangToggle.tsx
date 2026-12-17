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
      className="inline-flex h-11 shrink-0 items-center rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-1"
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
            className={`inline-flex h-full min-w-[30px] items-center justify-center rounded-[5px] px-2 text-[12.5px] font-semibold tracking-[0.01em] transition-colors sm:min-w-[34px] sm:px-2.5 ${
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
