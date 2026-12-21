import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { DiseaseIcon } from './DiseaseIcon';

export function DiseaseCard({ disease }) {
  const { language } = useLanguage();
  const t = uiTranslations[language];
  const content = disease[language] || disease.en;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs transition-colors hover:border-[#0b5ea8]">
      <div className="mb-3.5 flex items-start gap-3.5">
        <DiseaseIcon iconKey={disease.iconKey} theme={disease.theme} size="md" />
        <h2 className="pt-1 text-xl font-bold leading-snug text-[#172536]">
          {content.name}
        </h2>
      </div>

      <p className="mb-5 flex-1 text-base leading-relaxed text-[#3d5268]">
        {content.shortIntro}
      </p>

      <Link
        to={`/disease/${disease.slug}?lang=${language}`}
        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#0b5ea8] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#084a85]"
      >
        <span>{t.viewDetails}</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    </article>
  );
}
