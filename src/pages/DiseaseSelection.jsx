import { HeartHandshake, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { DISEASES } from '../data/diseases';
import { DiseaseCard } from '../components/DiseaseCard';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { WarningNotice } from '../components/WarningNotice';

export default function DiseaseSelection() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <section className="mb-7 rounded-3xl border border-[#d5e3f1] bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#b9e4cd] bg-[#e7f6ee] px-3.5 py-1 text-xs font-bold text-[#145c3e] sm:text-sm">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.freeAccessNote}</span>
            </div>
            <h1 className="text-2xl font-extrabold leading-tight text-[#084a85] sm:text-3xl">
              {t.diseaseSelectionTitle}
            </h1>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3d5268]">
              {t.diseaseSelectionSubtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#4b6077]">
              <Languages className="h-3.5 w-3.5 text-[#0b5ea8]" aria-hidden="true" />
              <span>{t.switchLanguage}</span>
            </span>
            <LanguageSwitcher />
          </div>
        </div>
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
