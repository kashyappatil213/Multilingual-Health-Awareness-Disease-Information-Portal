import { Link } from 'react-router-dom';
import { QrCode, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';

export function Footer() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  return (
    <footer className="no-print mt-12 border-t border-[#d9e4ef] bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#c4def7] bg-[#f0f7fd] px-4 py-3 text-sm font-semibold text-[#084a85]">
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.emergencyHelpline}</span>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-base font-bold text-[#172536]">{t.footerInitiative}</p>
            <p className="text-sm text-[#43586f]">{t.footerPurpose}</p>
            <p className="text-xs leading-relaxed text-[#5a6f85]">{t.footerSources}</p>
          </div>

          <Link
            to={`/qr?lang=${language}`}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#c4def7] bg-[#e8f2fc] px-4 py-2.5 text-sm font-semibold text-[#084a85] transition-colors hover:bg-[#d8ebfa]"
          >
            <QrCode className="h-4 w-4" aria-hidden="true" />
            <span>{t.footerQrLink}</span>
          </Link>
        </div>

        <p className="mt-6 border-t border-[#e8eff6] pt-4 text-xs text-[#64788d]">
          © {new Date().getFullYear()} {t.siteTitle}. {t.freeAccessNote}
        </p>
      </div>
    </footer>
  );
}
