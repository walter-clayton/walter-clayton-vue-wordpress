import { ref, watch } from 'vue';
import messages from './messages';

export const LOCALES = ['en', 'fr', 'es'];
const STORAGE_KEY = 'wc-locale';

const DATE_LOCALES = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' };

const detectLocale = () => {
  const saved = typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY);
  if (LOCALES.includes(saved)) return saved;
  const browser = (typeof navigator !== 'undefined' && navigator.language || 'en').slice(0, 2);
  return LOCALES.includes(browser) ? browser : 'en';
};

export const locale = ref(detectLocale());

watch(
  locale,
  (value) => {
    localStorage.setItem(STORAGE_KEY, value);
    document.documentElement.lang = value;
  },
  { immediate: true }
);

export const setLocale = (value) => {
  if (LOCALES.includes(value)) locale.value = value;
};

// t('blog.readMore') -> string (falls back to English).
// t('portfolio.all.showAll', { n: 22 }) fills in {n}.
export const t = (key, params) => {
  const lookup = (lang) => key.split('.').reduce((obj, part) => obj?.[part], messages[lang]);
  const value = lookup(locale.value) ?? lookup('en') ?? key;
  if (!params || typeof value !== 'string') return value;
  return value.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
};

export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString(DATE_LOCALES[locale.value], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

// WordPress (Polylang) does not expose post language through the REST API,
// so the language is read from the category slug suffix: afitpilot-fr, coding-en, ...
// Posts with no language-suffixed category (older posts) are treated as English.
const LANG_SUFFIX = /-(en|fr|es)$/;

export const categoryIdsByLanguage = (categories) => {
  const byLang = { en: [], fr: [], es: [] };
  for (const category of categories) {
    const match = category.slug.match(LANG_SUFFIX);
    if (match) byLang[match[1]].push(category.id);
  }
  return byLang;
};
