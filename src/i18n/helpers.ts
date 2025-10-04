import { commonTranslations } from './common';
import { glossaryTranslations } from './glossary';
import { sharedTranslations } from './shared';
import { validationTranslations } from './validation';

export const i18nNS = {
  COMMON: 'common',
  SHARED: 'shared',
  GLOSSARY: 'glossary',
  VALIDATION: 'validation',
  AUTH: 'auth',
  HOME: 'home',
} as const;

export const defaultNS = i18nNS.HOME;

export const enLang = {
  [i18nNS.COMMON]: commonTranslations['en'],
  [i18nNS.GLOSSARY]: glossaryTranslations['en'],
  [i18nNS.SHARED]: sharedTranslations['en'],
  [i18nNS.VALIDATION]: validationTranslations['en'],
} as const;

export function checkDuplicateTranslationKeys(englishResources: typeof enLang) {
  const enResources = Object.entries(englishResources);
  const allTranslations: Record<string, Set<string>> = {};

  for (let [namespace, translations] of enResources) {
    for (let translationKey in translations) {
      if (allTranslations[translationKey]) {
        allTranslations[translationKey].add(namespace);
      } else {
        allTranslations[translationKey] = new Set([namespace]);
      }
    }
  }

  for (let translationKey in allTranslations) {
    const namespaces = allTranslations[translationKey];
    if (namespaces.size > 1) {
      console.error(
        `Duplicate translations found for key \`${translationKey}\` in namespaces \`[${Array.from(
          namespaces
        )}]\``
      );
    }
  }
}
