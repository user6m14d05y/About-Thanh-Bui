import { useI18n, type Locale } from "@/i18n";

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
];

export default function LangToggle() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div role="group" aria-label={t.nav.langGroupAria} translate="no" className="seg h-10 shrink-0">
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
            className="seg__btn min-w-[32px] px-2 text-[12.5px] font-medium tracking-[0.01em] sm:min-w-[36px] sm:px-2.5"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
