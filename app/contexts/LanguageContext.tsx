import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

export type SupportedLanguage = 'en' | 'hi' | 'kn' | 'te';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  changeLanguage: (language: SupportedLanguage) => Promise<void>;
  isLoading: boolean;
  getSupportedLanguages: () => { code: SupportedLanguage; name: string; nativeName: string }[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [isLoading, setIsLoading] = useState(true);
  const { i18n: i18nInstance } = useTranslation();

  const supportedLanguages = [
    { code: 'en' as SupportedLanguage, name: 'English', nativeName: 'English' },
    { code: 'hi' as SupportedLanguage, name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'kn' as SupportedLanguage, name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'te' as SupportedLanguage, name: 'Telugu', nativeName: 'తెలుగు' },
  ];

  useEffect(() => {
    // Initialize language on mount
    const initializeLanguage = async () => {
      setIsLoading(true);
      try {
        await i18nInstance.loadLanguages(['en', 'hi', 'kn', 'te']);
        setCurrentLanguage(i18nInstance.language as SupportedLanguage);
      } catch (error) {
        console.warn('Failed to initialize language:', error);
        setCurrentLanguage('en');
      } finally {
        setIsLoading(false);
      }
    };

    initializeLanguage();
  }, [i18nInstance]);

  const changeLanguage = async (language: SupportedLanguage) => {
    setIsLoading(true);
    try {
      await i18nInstance.changeLanguage(language);
      setCurrentLanguage(language);
    } catch (error) {
      console.error('Failed to change language:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getSupportedLanguages = () => supportedLanguages;

  const value: LanguageContextType = {
    currentLanguage,
    changeLanguage,
    isLoading,
    getSupportedLanguages,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;