import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

import enCommon from './locales/en/common.json';
import enNavigation from './locales/en/navigation.json';
import enHome from './locales/en/home.json';
import enStories from './locales/en/stories.json';
import enTeam from './locales/en/team.json';
import enEvents from './locales/en/events.json';
import enAccessibility from './locales/en/accessibility.json';

import thCommon from './locales/th/common.json';
import thNavigation from './locales/th/navigation.json';
import thHome from './locales/th/home.json';
import thStories from './locales/th/stories.json';
import thTeam from './locales/th/team.json';
import thEvents from './locales/th/events.json';
import thAccessibility from './locales/th/accessibility.json';

const resources = {
  en: {
    common: enCommon,
    navigation: enNavigation,
    home: enHome,
    stories: enStories,
    team: enTeam,
    events: enEvents,
    accessibility: enAccessibility,
  },
  th: {
    common: thCommon,
    navigation: thNavigation,
    home: thHome,
    stories: thStories,
    team: thTeam,
    events: thEvents,
    accessibility: thAccessibility,
  },
};

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS: 'common',
    fallbackLng: 'en',
    
    // Language detection order
    detection: {
      order: ['querystring', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'i18nextLng',
    },
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    // Debugging (disable in production)
    debug: import.meta.env.DEV,
    
    // React options
    react: {
      useSuspense: false,
    },
    
    // Backend options (for dynamic loading)
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
  });

export default i18n;
