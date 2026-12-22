import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#0b5ea8] focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skipToContent}
      </a>

      {/* Institutional Identity Banner (scrolls naturally to preserve mobile reading space) */}
      <div className="no-print border-b border-[#e4ecf4] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2.5 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5">
          <img
            src="/assets/ncrd-logo.jpg"
            alt="NCRD Logo"
            className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
            width="56"
            height="56"
          />

          <Link
            to={`/?lang=${language}`}
            className="min-w-0 flex-1 text-center leading-tight"
          >
            <span className="block text-[13px] font-extrabold tracking-tight text-[#084a85] sm:text-lg md:text-xl">
              NCRD’s Sterling Institute of Pharmacy,
            </span>
            <span className="mt-0.5 block text-[11px] font-bold text-[#1c7c54] sm:text-sm md:text-[15px]">
              (NSS Unit SD-68) Nerul Navi Mumbai
            </span>
          </Link>

          <img
            src="/assets/nss-logo.jpg"
            alt="National Service Scheme (NSS) Logo"
            className="h-11 w-11 shrink-0 rounded-full object-contain sm:h-14 sm:w-14"
            width="56"
            height="56"
          />
        </div>
      </div>

      {/* Slim Sticky Bar with Portal Link & Language Switcher */}
      <header className="no-print sticky top-0 z-40 border-b border-[#d9e4ef] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
          <Link
            to={`/?lang=${language}`}
            className="inline-flex min-w-0 items-center gap-2 rounded-lg py-1 text-[#084a85] hover:text-[#0b5ea8]"
          >
            <Home className="h-4 w-4 shrink-0 text-[#0b5ea8]" aria-hidden="true" />
            <span className="truncate text-sm font-bold sm:text-base">
              {t.siteTitle}
            </span>
          </Link>

          <div className="shrink-0">
            <LanguageSwitcher compact />
          </div>
        </div>
      </header>
    </>
  );
}
