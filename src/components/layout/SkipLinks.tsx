import { useTranslation } from 'react-i18next';

const SkipLinks = () => {
  const { t } = useTranslation('navigation');

  return (
    <div className="skip-links">
      <a href="#main-content" className="skip-link">
        {t('accessibility.skipToContent')}
      </a>
      <a href="#main-navigation" className="skip-link">
        {t('accessibility.skipToNavigation')}
      </a>
    </div>
  );
};

export default SkipLinks;
