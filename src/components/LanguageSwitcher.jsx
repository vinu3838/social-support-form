import { useTranslation } from 'react-i18next';
import { HiTranslate } from 'react-icons/hi';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const toggle = () => {
    const next = isAr ? 'en' : 'ar';
    i18n.changeLanguage(next);
    document.documentElement.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', next);
  };

  return (
    <button
      onClick={toggle}
      className="inline-flex items-center gap-1.5 rounded-lg border border-gov-gold bg-white/10 px-3 py-1.5
        text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-colors"
      aria-label="Switch language"
    >
      <HiTranslate className="w-4 h-4" aria-hidden="true" />
      {t('nav.language')}
    </button>
  );
}
