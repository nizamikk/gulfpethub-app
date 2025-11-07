import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import commonEn from "./en/common.json";
import homeEn from "./en/home.json";
import servicesEn from "./en/services.json";
import formsEn from "./en/forms.json";

import commonAr from "./ar/common.json";
import homeAr from "./ar/home.json";
import servicesAr from "./ar/services.json";
import formsAr from "./ar/forms.json";

const resources = {
  en: {
    common: commonEn,
    home: homeEn,
    services: servicesEn,
    forms: formsEn,
  },
  ar: {
    common: commonAr,
    home: homeAr,
    services: servicesAr,
    forms: formsAr,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    defaultNS: "common",
    ns: ["common", "home", "services", "forms"],
    
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "gph-lang",
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: true,
    },
  });

export default i18n;
