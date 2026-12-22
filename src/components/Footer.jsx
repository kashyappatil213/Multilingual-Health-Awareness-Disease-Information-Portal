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
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/ncrd-logo.jpg"
                alt="NCRD Logo"
                className="h-10 w-10 shrink-0 object-contain"
                width="40"
                height="40"
                loading="lazy"
              />
              <img
                src="/assets/nss-logo.jpg"
                alt="NSS Logo"
                className="h-10 w-10 shrink-0 rounded-full object-contain"
                width="40"
                height="40"
                loading="lazy"
              />
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-tight text-[#084a85] sm:text-base">
                  NCRD’s Sterling Institute of Pharmacy,
                </p>
                <p className="text-xs font-bold text-[#1c7c54] sm:text-sm">
                  (NSS Unit SD-68) Nerul Navi Mumbai
                </p>
              </div>
            </div>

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
          © {new Date().getFullYear()} NCRD’s Sterling Institute of Pharmacy, (NSS Unit SD-68) Nerul Navi Mumbai.
        </p>
      </div>
    </footer>
  );
}
