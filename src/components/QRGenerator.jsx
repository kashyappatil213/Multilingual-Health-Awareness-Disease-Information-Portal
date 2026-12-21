import { useEffect, useState } from 'react';
import {
  QrCode,
  Download,
  FileText,
  CheckCircle2,
  AlertCircle,
  Lock,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations/ui';
import { getConfiguredProductionUrl, validateProductionUrl } from '../config/siteConfig';
import { generateQrDataUrl, downloadQrPng, downloadQrPdf } from '../utils/qrExport';

export function QRGenerator() {
  const { language } = useLanguage();
  const t = uiTranslations[language];

  const autoConfig = getConfiguredProductionUrl();
  const [customUrl, setCustomUrl] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [busyType, setBusyType] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const activeUrl = customUrl || autoConfig.url;
  const isReady = Boolean(activeUrl);

  useEffect(() => {
    let cancelled = false;
    if (!activeUrl) {
      setQrDataUrl('');
      return undefined;
    }

    generateQrDataUrl(activeUrl, 640)
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const getErrorMessage = (reason) => {
    if (reason === 'https_required') return t.qrErrorHttps;
    if (reason === 'localhost') return t.qrErrorLocalhost;
    if (reason === 'placeholder') return t.qrErrorPlaceholder;
    return t.qrErrorInvalid;
  };

  const handleApplyUrl = (event) => {
    event.preventDefault();
    setSuccessMsg('');
    const result = validateProductionUrl(inputValue);
    if (!result.valid) {
      setInputError(getErrorMessage(result.reason));
      return;
    }
    setInputError('');
    setCustomUrl(result.normalized);
  };

  const handleReset = () => {
    setCustomUrl('');
    setInputValue('');
    setInputError('');
    setSuccessMsg('');
  };

  const handleDownloadPng = async () => {
    if (!isReady) return;
    setBusyType('png');
    setSuccessMsg('');
    try {
      await downloadQrPng(activeUrl);
      setSuccessMsg(t.qrDownloadSuccessPng);
    } finally {
      setBusyType('');
    }
  };

  const handleDownloadPdf = async () => {
    if (!isReady) return;
    setBusyType('pdf');
    setSuccessMsg('');
    try {
      await downloadQrPdf(activeUrl);
      setSuccessMsg(t.qrDownloadSuccessPdf);
    } finally {
      setBusyType('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      {isReady ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-[#b9e4cd] bg-[#e7f6ee] p-4 text-[#145c3e]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-semibold leading-relaxed sm:text-base">
            {t.qrStatusReady}
          </p>
        </div>
      ) : (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#e8cc8f] bg-[#fffbeb] p-4 text-[#78350f]"
        >
          <Lock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-sm font-bold leading-relaxed sm:text-base">
              {t.qrStatusLocked}
            </p>
            <p className="text-sm leading-relaxed text-[#6d4206]">
              {t.qrLockedHelp}
            </p>
          </div>
        </div>
      )}

      {/* Optional URL Configuration Input (for NSS Coordinator) */}
      <form
        onSubmit={handleApplyUrl}
        className="rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs"
      >
        <label
          htmlFor="production-url-input"
          className="block text-base font-bold text-[#172536]"
        >
          {t.qrInputLabel}
        </label>
        <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
          <input
            id="production-url-input"
            type="url"
            inputMode="url"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (inputError) setInputError('');
            }}
            placeholder={t.qrInputPlaceholder}
            className="min-h-[48px] flex-1 rounded-xl border border-[#c6d4e3] bg-[#f9fbfd] px-4 py-2.5 text-base text-[#172536] placeholder:text-[#7b8fa3] focus:border-[#0b5ea8] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[48px] shrink-0 rounded-xl bg-[#0b5ea8] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#084a85] cursor-pointer"
          >
            {t.qrApplyUrl}
          </button>
          {customUrl && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[48px] shrink-0 rounded-xl border border-[#c6d4e3] bg-white px-4 py-2.5 text-sm font-semibold text-[#33485e] hover:bg-[#f1f5f9] cursor-pointer"
            >
              {t.qrResetUrl}
            </button>
          )}
        </div>
        {inputError && (
          <p className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-[#b91c1c]">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{inputError}</span>
          </p>
        )}
      </form>

      {/* Preview + Download Card */}
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d9e4ef] bg-white p-6 shadow-xs">
          {isReady && qrDataUrl ? (
            <div className="rounded-xl border border-[#d6e0eb] bg-white p-3">
              <img
                src={qrDataUrl}
                alt={`Single QR code for ${activeUrl}`}
                className="h-56 w-56 object-contain"
                width="224"
                height="224"
              />
            </div>
          ) : (
            <div className="flex h-56 w-56 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c6d4e3] bg-[#f8fafc] px-4 text-center text-[#64788d]">
              <QrCode className="mb-2 h-14 w-14 opacity-45" aria-hidden="true" />
              <span className="text-sm font-medium">{t.qrDestinationLabel}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs sm:p-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#172536]">{t.qrDestinationLabel}</h2>
            {isReady ? (
              <a
                href={activeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 break-all rounded-xl border border-[#c4def7] bg-[#f0f7fd] px-4 py-2.5 text-sm font-semibold text-[#084a85] hover:bg-[#e1effc] sm:text-base"
              >
                <span>{activeUrl}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <p className="rounded-xl border border-[#e5edf5] bg-[#f8fafc] px-4 py-2.5 text-sm text-[#64788d]">
                —
              </p>
            )}

            <p className="text-sm leading-relaxed text-[#43586f]">
              {t.qrReliabilityNote}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={!isReady || Boolean(busyType)}
                onClick={handleDownloadPng}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0b5ea8] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#084a85] disabled:cursor-not-allowed disabled:bg-[#9bb3cb]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>{busyType === 'png' ? t.qrGenerating : t.qrDownloadPng}</span>
              </button>

              <button
                type="button"
                disabled={!isReady || Boolean(busyType)}
                onClick={handleDownloadPdf}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1c7c54] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#156142] disabled:cursor-not-allowed disabled:bg-[#9cbab0]"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                <span>{busyType === 'pdf' ? t.qrGenerating : t.qrDownloadPdf}</span>
              </button>
            </div>

            {successMsg && (
              <p role="status" className="text-sm font-semibold text-[#145c3e]">
                {successMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Printing Checklist */}
      <section className="rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="mb-3 text-xl font-bold text-[#172536]">{t.qrPrintGuideTitle}</h2>
        <ol className="list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-[#33485e]">
          {t.qrPrintSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
