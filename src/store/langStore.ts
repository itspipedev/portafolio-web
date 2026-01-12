import { atom } from 'nanostores';

export type Lang = 'en' | 'es';

export const $lang = atom<Lang>('en');

export function setLang(lang: Lang) {
  $lang.set(lang);
  // Persist preference if needed, but for now simple state
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('lang', lang);
  }
}

// Initialize from localStorage if available
if (typeof localStorage !== 'undefined') {
  const saved = localStorage.getItem('lang') as Lang;
  if (saved === 'en' || saved === 'es') {
    $lang.set(saved);
  } else {
    // Detect browser language
    const browserLang = navigator.language.startsWith('es') ? 'es' : 'en';
    $lang.set(browserLang);
  }
}
