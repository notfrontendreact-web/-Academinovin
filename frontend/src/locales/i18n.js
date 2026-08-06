import { createI18n } from 'vue-i18n';
import fa from './fa.json';
import en from './en.json';

const savedLang = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'fa' : 'fa';

const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: 'fa',
  messages: { fa, en },
});

export function setLang(lang) {
  i18n.global.locale.value = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang === 'fa' ? 'fa' : 'en';
}

export default i18n;
