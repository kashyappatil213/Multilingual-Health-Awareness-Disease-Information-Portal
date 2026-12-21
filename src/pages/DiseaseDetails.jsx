import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUp, BookOpen, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { DISEASE_MAP, DISEASES, SECTION_ORDER } from '../data/diseases';
import { DiseaseIcon } from '../components/DiseaseIcon';
import { SectionNav } from '../components/SectionNav';
import { InformationSection } from '../components/InformationSection';
import { WarningNotice } from '../components/WarningNotice';
import NotFound from './NotFound';

export default function DiseaseDetails() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const t = uiTranslations[language];

  const disease = DISEASE_MAP[slug];
  const [activeSection, setActiveSection] = useState(SECTION_ORDER[0]);

  useEffect(() => {
    if (!disease) return undefined;

    const hashId = window.location.hash.replace('#', '');
    if (hashId && SECTION_ORDER.includes(hashId)) {
      setActiveSection(hashId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id;
          setActiveSection(id);
          // Keep hash updated subtly so switching language keeps user at same section
          if (window.location.hash !== `#${id}`) {
            window.history.replaceState(
              null,
              '',
              `${window.location.pathname}${window.location.search}#${id}`
            );
          }
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5]
      }
    );

    SECTION_ORDER.forEach((key) => {
      const el = document.getElementById(key);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [disease, slug]);

  if (!disease) {
    return <NotFound />;
  }

  const content = disease[language] || disease.en;
  const otherDiseases = DISEASES.filter((d) => d.slug !== disease.slug);

  const handleJump = (sectionKey) => {
    setActiveSection(sectionKey);
    const el = document.getElementById(sectionKey);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#${sectionKey}`
    );
  };

  return (
    <main id="main-content" className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
      {/* Top back button */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/diseases?lang=${language}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6e0eb] bg-white px-4 py-2 text-sm font-semibold text-[#084a85] transition-colors hover:border-[#0b5ea8] hover:bg-[#e8f2fc]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToDiseases}</span>
        </Link>
      </div>

      {/* Disease Introduction Card */}
      <header className="rounded-3xl border border-[#d5e3f1] bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-start gap-4">
          <DiseaseIcon iconKey={disease.iconKey} theme={disease.theme} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold leading-tight text-[#084a85] sm:text-3xl">
              {content.name}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[#3d5268]">
              {content.shortIntro}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-[#e8eff6] pt-4">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#4b6077]">
            {t.definitionHeading}
          </h2>
          <p className="text-base leading-relaxed text-[#25394f] sm:text-[1.0625rem]">
            {content.definition}
          </p>
          <div className="flex items-start gap-2.5 rounded-xl border border-[#b9e4cd] bg-[#e7f6ee] p-3.5 text-sm font-medium leading-relaxed text-[#145c3e] sm:text-base">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              <strong className="font-bold">{t.quickTipHeading}:</strong> {content.keyFact}
            </p>
          </div>
        </div>
      </header>

      {/* Sticky Quick Section Navigation */}
      <SectionNav
        activeSection={activeSection}
        labels={t.sectionShort}
        ariaLabel={t.jumpToSection}
        onJump={handleJump}
      />

      {/* Emergency Warning */}
      <WarningNotice variant="emergency" title={t.emergencyHeading}>
        <p>{content.emergencyWarning}</p>
      </WarningNotice>

      {/* Six Required Sections in Exact Sequence */}
      <div className="space-y-5">
        {SECTION_ORDER.map((sectionKey) => (
          <InformationSection
            key={sectionKey}
            sectionKey={sectionKey}
            heading={t.sections[sectionKey]}
            data={content.sections[sectionKey]}
            tableNote={content.sections[sectionKey]?.table ? t.keyTableNote : ''}
          />
        ))}
      </div>

      {/* Guideline Verification & Discrepancy Note */}
      {content.guidelineNote && (
        <WarningNotice variant="guideline" title={t.guidelineUpdateHeading}>
          <p>{content.guidelineNote}</p>
        </WarningNotice>
      )}

      {/* Medical Disclaimer */}
      <WarningNotice variant="disclaimer" title={t.disclaimerHeading}>
        <p>{t.disclaimerText}</p>
        <p className="mt-1.5 font-semibold">{t.noSelfMedication}</p>
      </WarningNotice>

      {/* References */}
      {content.references && content.references.length > 0 && (
        <section className="rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs">
          <div className="mb-2.5 flex items-center gap-2 text-base font-bold text-[#172536]">
            <BookOpen className="h-4 w-4 text-[#0b5ea8]" aria-hidden="true" />
            <h2>{t.referenceBasisLabel}</h2>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#43586f]">
            {content.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Quick Switcher to Other 4 Diseases */}
      <section className="no-print rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-[#172536]">{t.otherDiseases}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {otherDiseases.map((item) => {
            const info = item[language] || item.en;
            return (
              <Link
                key={item.slug}
                to={`/disease/${item.slug}?lang=${language}`}
                className="flex min-h-[64px] items-center gap-3 rounded-xl border border-[#d9e4ef] bg-[#f9fbfd] p-3.5 transition-colors hover:border-[#0b5ea8] hover:bg-[#e8f2fc]"
              >
                <DiseaseIcon iconKey={item.iconKey} theme={item.theme} size="sm" />
                <span className="text-base font-bold leading-snug text-[#084a85]">
                  {info.name}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eff6] pt-4">
          <Link
            to={`/diseases?lang=${language}`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#d6e0eb] bg-white px-4 py-2 text-sm font-semibold text-[#084a85] hover:bg-[#e8f2fc]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToDiseases}</span>
          </Link>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#d6e0eb] bg-white px-4 py-2 text-sm font-semibold text-[#33485e] hover:bg-[#f1f5f9] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToTop}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
