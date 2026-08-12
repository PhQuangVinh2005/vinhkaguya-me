import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { portfolioContent, seoContent } from '../data/portfolioData';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'vi' || urlLang === 'en') return urlLang;
      const saved = localStorage.getItem('portfolio-language');
      return saved === 'vi' || saved === 'en' ? saved : 'vi';
    } catch {
      return 'vi';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('portfolio-language', language);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', language);
      window.history.replaceState(null, '', url.pathname + '?' + url.searchParams.toString() + url.hash);
    } catch (e) {
      console.error(e);
    }
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage(prev => (prev === 'vi' ? 'en' : 'vi')),
    content: portfolioContent[language],
    seo: seoContent[language]
  }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
