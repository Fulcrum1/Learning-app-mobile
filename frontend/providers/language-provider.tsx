import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Language = "en" | "jp";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  toggleLanguage: () => Promise<void>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    (async () => {
      const storedLanguage = await AsyncStorage.getItem("@language");
      console.log("Loaded language:", storedLanguage);
      if (storedLanguage) {
        setLanguageState(storedLanguage as Language);
      }
    })();
  }, []);

  const setLanguage = async (lang: Language) => {
    await AsyncStorage.setItem("@language", lang);
    setLanguageState(lang);
    console.log("Language changed to:", lang);
  };

  const toggleLanguage = async () => {
    const newLanguage: Language = language === "en" ? "jp" : "en";
    await setLanguage(newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
