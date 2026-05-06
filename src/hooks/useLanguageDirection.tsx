import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const useLanguageDirection = () => {
  const { i18n } = useTranslation();

  const getSavedLang = () => {
    return JSON.parse(localStorage.getItem("lang") || `"en"`);
  };

  const [language, setLanguage] = useState(getSavedLang());

  useEffect(() => {
    const savedLang = getSavedLang();
    if (i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
    document.body.dir = savedLang === "ar" ? "rtl" : "ltr";
  }, []); // Run only once on mount

  useEffect(() => {
    document.body.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]); // Ensure direction updates instantly

  const changeLanguage = (lang: string) => {
    setLanguage(lang); // Update state to trigger re-render
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", JSON.stringify(lang));
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
  };

  return changeLanguage;
};

export default useLanguageDirection;
