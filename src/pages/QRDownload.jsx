import { Link } from 'react-router-dom';
import { ArrowLeft, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { QRGenerator } from '../components/QRGenerator';

export default function QRDownload() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="no-print mb-5 flex flex-wrap items-center gap-3">
        <Link
          to={`/diseases?lang=${language}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6e0eb] bg-white px-4 py-2 text-sm font-semibold text-[#084a85] transition-colors hover:border-[#0b5ea8] hover:bg-[#e8f2fc]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToDiseases}</span>
        </Link>
      </div>

      <header className="mb-6 rounded-2xl border border-[#d5e3f1] bg-white p-5 shadow-xs sm:p-7">
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#c4def7] bg-[#e8f2fc] text-[#0b5ea8]">
          <QrCode className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-extrabold leading-tight text-[#084a85] sm:text-3xl">
          {t.qrPageTitle}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3d5268]">
          {t.qrPageSubtitle}
        </p>
      </header>

      <QRGenerator />
    </main>
  );
}
