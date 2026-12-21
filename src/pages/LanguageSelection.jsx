import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, QrCode, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../config/siteConfig';
import { uiTranslations } from '../data/translations/ui';
import { DISEASES } from '../data/diseases';
import { DiseaseIcon } from '../components/DiseaseIcon';

export default function LanguageSelection() {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const t = uiTranslations[language];

  const handleSelectLanguage = (code) => {
    setLanguage(code);
    navigate(`/diseases?lang=${code}`);
  };

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Welcome Card */}
      <section className="rounded-3xl border border-[#d5e3f1] bg-white p-6 text-center shadow-xs sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b9e4cd] bg-[#e7f6ee] px-4 py-1.5 text-sm font-semibold text-[#145c3e]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.heroBadge}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#084a85] sm:text-4xl">
          {t.chooseLanguageTitle}
        </h1>
        <p className="mt-2 text-lg font-semibold text-[#1c7c54]">
          English • हिंदी • मराठी
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3d5268] sm:text-lg">
          {t.chooseLanguageSubtitle}
        </p>

        {/* Three Large Prominent Language Buttons */}
        <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isCurrent = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelectLanguage(lang.code)}
                className={`group flex min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-5 py-5 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#0b5ea8] bg-[#0b5ea8] text-white shadow-sm hover:bg-[#084a85]'
                    : 'border-[#c4def7] bg-[#f4f9fe] text-[#084a85] hover:border-[#0b5ea8] hover:bg-[#e8f2fc]'
                }`}
              >
                <span className="text-2xl font-extrabold leading-tight">
                  {lang.nativeLabel}
                </span>
                <span
                  className={`text-sm font-medium ${
                    isCurrent ? 'text-blue-100' : 'text-[#43586f]'
                  }`}
                >
                  {lang.subLabel}
                </span>
                <ArrowRight
                  className={`mt-1 h-5 w-5 transition-transform group-hover:translate-x-1 ${
                    isCurrent ? 'text-white' : 'text-[#0b5ea8]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Simple Trust Points */}
        <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#3d5268]">
          {t.heroInfoPoints.map((point, idx) => (
            <li key={idx} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1c7c54]" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Preview of 5 Diseases Covered */}
      <section className="mt-8 rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="mb-4 text-center text-base font-bold uppercase tracking-wide text-[#4b6077]">
          {t.diseasesCoveredLabel}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {DISEASES.map((disease) => {
            const info = disease[language] || disease.en;
            return (
              <div
                key={disease.slug}
                className="flex items-center gap-3 rounded-xl border border-[#e6edf5] bg-[#f9fbfd] p-3"
              >
                <DiseaseIcon iconKey={disease.iconKey} theme={disease.theme} size="sm" />
                <span className="text-sm font-bold leading-snug text-[#172536]">
                  {info.name}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subtle Volunteer QR Link */}
      <div className="mt-6 text-center">
        <p className="text-sm text-[#556a80]">
          {t.homeQrNote}{' '}
          <Link
            to={`/qr?lang=${language}`}
            className="inline-flex items-center gap-1 font-semibold text-[#0b5ea8] underline decoration-[#0b5ea8]/40 underline-offset-4 hover:text-[#084a85]"
          >
            <QrCode className="h-4 w-4" aria-hidden="true" />
            <span>{t.openQrPage}</span>
          </Link>
        </p>
      </div>
    </main>
  );
}
