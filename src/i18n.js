import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from './i18n/en.json'
import es from './i18n/es.json'
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(initReactI18next)
  .init({
    resources:{
      'en':{
        translation:en
      },
      'es':{
        translation:es
      }
    },
    lng: "en", 
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag", "path", "subdomain"],
      caches: ["localStorage"], // saves last used language
    }
  });


export default i18n;