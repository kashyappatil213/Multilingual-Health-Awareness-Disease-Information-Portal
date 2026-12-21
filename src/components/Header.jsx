import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { language } = useLanguage();
  const t = uiTranslations[language];
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#d9e4ef] bg-white/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#0b5ea8] focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skipToContent}
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          to={`/?lang=${language}`}
          className="flex min-w-0 items-center gap-2.5 rounded-lg py-0.5 text-left"
        >
          <img
            src="/icons/nss-emblem.svg"
            alt=""
            className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
            width="40"
            height="40"
          />
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold leading-tight text-[#084a85] sm:text-lg">
              {t.siteTitle}
            </span>
            <span className="hidden truncate text-xs text-[#4b6077] sm:block">
              {t.siteSubtitle}
            </span>
          </div>
        </Link>

        {!isHome && (
          <div className="shrink-0">
            <LanguageSwitcher compact />
          </div>
        )}
      </div>
    </header>
  );
}
