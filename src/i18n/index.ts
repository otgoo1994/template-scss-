import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEn from './translation/en';
import translationMn from './translation/mn';

i18n.use(initReactI18next).init({
  resources: {
    mn: {
      translation: translationMn,
    },
    en: {
      translation: translationEn,
    },
  },
  lng: localStorage.getItem('i18nextLng') || 'mn',
  debug: true,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
