import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import i18n, { setLang } from './locales/i18n'

// Set initial direction based on saved language
const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'fa' : 'fa';
document.documentElement.dir = saved === 'fa' ? 'rtl' : 'ltr';
document.documentElement.lang = saved === 'fa' ? 'fa' : 'en';

const app = createApp(App);
app.use(router);
app.use(i18n);
app.provide('setLang', setLang);
app.mount('#app');
