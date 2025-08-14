import { I18n } from 'i18n-js';
import * as Localization from 'react-native-localize';
import en from './longuageJSONs/en';
import fa from './longuageJSONs/fa';
import hi from './longuageJSONs/hi';
import ml from './longuageJSONs/ml';
import ne from './longuageJSONs/ne';
import pa from './longuageJSONs/pa';
import te from './longuageJSONs/te';
import ur from './longuageJSONs/ur';

const translations = {
  en,
  hi,
  ur,
  pa,
  te,
  ml,
  fa,
  ne,
};

const i18n = new I18n(translations);

export const setI18nConfig = (lang?: string) => {
  const fallback = { languageTag: 'en' };
  const locale =
    lang || Localization.getLocales()[0]?.languageTag || fallback.languageTag;
  i18n.locale = locale;
};

export default i18n;
