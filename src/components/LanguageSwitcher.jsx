import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../config/siteConfig';
import { uiTranslations } from '../data/translations/ui';
import { Languages } from 'lucide-react';

export function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage } = useLanguage();
  const t = uiTranslations[language];

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-xl border border-[#d6e0eb] bg-white p-1 ${
        compact ? 'text-sm' : 'text-sm sm:text-base'
      }`}
      role="group"
      aria-label={t.switchLanguage}
    >
      {!compact && (
        <Languages className="ml-1.5 h-4 w-4 text-[#0b5ea8] shrink-0" aria-hidden="true" />
      )}
      {SUPPORTED_LANGUAGES.map((lang) => {
        const active = language === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={active}
            className={`min-h-[38px] rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              compact ? 'px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm' : 'px-3 py-1.5 text-sm sm:text-base'
            } ${
              active
                ? 'bg-[#0b5ea8] text-white shadow-xs'
                : 'text-[#28425e] hover:bg-[#e8f2fc] hover:text-[#0b5ea8]'
            }`}
          >
            {compact && lang.code === 'en' ? 'EN' : lang.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
