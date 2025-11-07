import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function useLanguageDirection() {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;
  const direction = currentLanguage === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = currentLanguage;
  }, [direction, currentLanguage]);

  return { language: currentLanguage, direction };
}
