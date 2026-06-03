import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { HiLibrary } from 'react-icons/hi';
import { FormProvider } from './context/FormContext';
import { FormPage } from './pages/FormPage';
import { LanguageSwitcher } from './components/LanguageSwitcher';

function Header() {
  const { t } = useTranslation();
  return (
    <header className="bg-gov-blue text-white shadow-lg" role="banner">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-full bg-gov-gold/20 border-2 border-gov-gold flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <HiLibrary className="w-5 h-5 text-gov-gold" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold leading-tight truncate">
              {t('app.title')}
            </h1>
            <p className="text-xs text-white/70 truncate">{t('app.subtitle')}</p>
          </div>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', i18n.language);
  }, [i18n.language]);

  return (
    <FormProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-primary-50 flex flex-col">
        <Header />
        <main
          className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8"
          role="main"
          id="main-content"
        >
          <Routes>
            <Route path="/" element={<FormPage />} />
            <Route path="*" element={<FormPage />} />
          </Routes>
        </main>
        <footer className="py-4 text-center text-xs text-gray-400" role="contentinfo">
          © {new Date().getFullYear()} Social Support Portal. All rights reserved.
        </footer>
      </div>
    </FormProvider>
  );
}
