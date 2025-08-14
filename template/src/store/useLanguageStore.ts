import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import i18n from '../i18n';

type LanguageStore = {
  language: string;
  setLanguage: (lang: string) => Promise<void>;
  hydrateLanguage: () => Promise<void>;
};

export const useLanguageStore = create<LanguageStore>(set => ({
  language: 'en',

  setLanguage: async lang => {
    i18n.locale = lang;
    await AsyncStorage.setItem('APP_LANG', lang);
    set({ language: lang });
  },

  hydrateLanguage: async () => {
    const storedLang = await AsyncStorage.getItem('APP_LANG');
    const lang = storedLang || 'en';
    i18n.locale = lang;
    set({ language: lang });
  },
}));
