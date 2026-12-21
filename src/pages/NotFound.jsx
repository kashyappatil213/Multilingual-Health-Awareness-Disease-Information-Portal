import { Link } from 'react-router-dom';
import { Home, List } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';

export default function NotFound() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <main id="main-content" className="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
      <div className="rounded-3xl border border-[#d9e4ef] bg-white p-8 shadow-xs">
        <p className="text-5xl font-extrabold text-[#0b5ea8]">404</p>
        <h1 className="mt-3 text-2xl font-bold text-[#172536]">{t.notFoundTitle}</h1>
        <p className="mt-2 text-base text-[#43586f]">{t.notFoundBody}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to={`/?lang=${language}`}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0b5ea8] px-5 py-3 text-base font-semibold text-white hover:bg-[#084a85]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{t.goHome}</span>
          </Link>
          <Link
            to={`/diseases?lang=${language}`}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#c4def7] bg-[#e8f2fc] px-5 py-3 text-base font-semibold text-[#084a85] hover:bg-[#d8ebfa]"
          >
            <List className="h-4 w-4" aria-hidden="true" />
            <span>{t.goDiseases}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
