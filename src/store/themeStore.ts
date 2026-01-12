import { atom } from 'nanostores';

export type Theme = 'dark' | 'light';

// Check local storage or system preference
const getInitialTheme = (): Theme => {
  if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
    return localStorage.getItem('theme') as Theme;
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark'; // Default
};

export const theme = atom<Theme>(getInitialTheme());

// Effect to apply theme
if (typeof window !== 'undefined') {
  theme.subscribe(newTheme => {
    const root = document.documentElement;
    if (newTheme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', newTheme);
  });
}
