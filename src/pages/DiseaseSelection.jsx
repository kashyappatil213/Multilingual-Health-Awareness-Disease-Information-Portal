import { Link } from 'react-router-dom';
import { ArrowLeft, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { DISEASES } from '../data/diseases';
import { DiseaseCard } from '../components/DiseaseCard';
import { WarningNotice } from '../components/WarningNotice';

export default function DiseaseSelection() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5">
        <Link
          to={`/?lang=${language}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6e0eb] bg-white px-4 py-2 text-sm font-semibold text-[#084a85] transition-colors hover:border-[#0b5ea8] hover:bg-[#e8f2fc]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToLanguage}</span>
        </Link>
      </div>

      <section className="mb-7 rounded-2xl border border-[#d5e3f1] bg-white p-5 shadow-xs sm:p-7">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#e7f6ee] px-3 py-1 text-xs font-bold text-[#145c3e] sm:text-sm">
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
          <span>{t.freeAccessNote}</span>
        </div>
        <h1 className="text-2xl font-extrabold leading-tight text-[#084a85] sm:text-3xl">
          {t.diseaseSelectionTitle}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3d5268]">
          {t.diseaseSelectionSubtitle}
        </p>
      </section>

      <section
        aria-label={t.diseaseSelectionTitle}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {DISEASES.map((disease) => (
          <DiseaseCard key={disease.slug} disease={disease} />
        ))}
      </section>

      <div className="mt-8">
        <WarningNotice variant="disclaimer" title={t.disclaimerHeading}>
          <p>{t.disclaimerText}</p>
        </WarningNotice>
      </div>
    </main>
  );
}
