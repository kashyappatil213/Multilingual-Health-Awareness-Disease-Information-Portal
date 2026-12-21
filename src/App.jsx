import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { uiTranslations } from './data/translations/ui';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import LanguageSelection from './pages/LanguageSelection';
import DiseaseSelection from './pages/DiseaseSelection';
import DiseaseDetails from './pages/DiseaseDetails';
import NotFound from './pages/NotFound';

// Lazy-load QR page so normal patients scanning the QR never download jsPDF or qrcode
const QRDownload = lazy(() => import('./pages/QRDownload'));

function LoadingFallback() {
  const { language } = useLanguage();
  const t = uiTranslations[language];
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <div className="inline-flex items-center gap-3 rounded-2xl border border-[#d9e4ef] bg-white px-6 py-4 text-base font-semibold text-[#084a85] shadow-xs">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0b5ea8] border-t-transparent" />
        <span>{t.loading}</span>
      </div>
    </div>
  );
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <OfflineIndicator />
      <Header />
      <ScrollToTop />
      <div className="flex-1">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<LanguageSelection />} />
            <Route path="/diseases" element={<DiseaseSelection />} />
            <Route path="/disease/:slug" element={<DiseaseDetails />} />
            <Route path="/qr" element={<QRDownload />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
