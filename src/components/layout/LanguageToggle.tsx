import { useTranslation } from 'react-i18next';
import { FiGlobe, FiChevronRight } from 'react-icons/fi';

const LanguageToggle = () => {
  const { i18n, t } = useTranslation('navigation');

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'th' : 'en';
    i18n.changeLanguage(newLang);
  };

  const currentLang = i18n.language === 'th' ? 'th' : 'en';
  const nextLang = currentLang === 'en' ? 'th' : 'en';

  return (
    <button
      onClick={toggleLanguage}
      className="group flex items-center gap-2 px-4 py-2 rounded-full
                 bg-white border border-neutral-300 shadow-sm
                 hover:bg-primary-50 hover:border-primary-300
                 transition-all duration-200
                 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-1
                 dark:bg-[color:var(--color-card-bg)] dark:border-[color:var(--color-divider)]
                 dark:hover:bg-[color:var(--color-card-hover)] dark:hover:border-[color:var(--color-primary)]"
      aria-label={t('language.switchTo', {
        language: nextLang === 'th' ? t('language.thai') : t('language.english'),
      })}
      title={t('language.switch')}
      type="button"
      role="button"
    >
      {/* Globe icon */}
      <FiGlobe
        className="w-5 h-5 text-[color:var(--color-primary)] dark:text-[color:var(--color-primary)]"
        aria-hidden="true"
      />

      {/* Language text */}
      <span className="font-medium text-sm text-[color:var(--color-text-primary)] dark:text-[color:var(--color-text-primary)]">
        {currentLang === 'en' ? 'English' : 'ไทย'}
      </span>

      {/* Chevron indicator */}
      <FiChevronRight
        className="w-4 h-4 text-[color:var(--color-text-secondary)] transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
};

export default LanguageToggle;
