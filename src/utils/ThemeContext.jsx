import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const defaultTheme = {
  primary: '#333C83',
  secondary: '#F24A72',
  accent: '#FDAF75',
  background: '#FEFEFE',
  text: '#1F2937',
  mode: 'light'
};

const ThemeContext = createContext({
  theme: defaultTheme,
  setThemeFromPalette: () => {},
  toggleMode: () => {},
});

function applyThemeToCSSVariables(theme) {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.primary);
  root.style.setProperty('--color-secondary', theme.secondary);
  root.style.setProperty('--color-accent', theme.accent);
  root.style.setProperty('--color-background', theme.background);
  root.style.setProperty('--color-text', theme.text);

  root.classList.toggle('dark', theme.mode === 'dark');
}

export const ThemeProvider = ({ children, initial = defaultTheme }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ppgn-theme');
    return saved ? JSON.parse(saved) : initial;
  });

  useEffect(() => {
    applyThemeToCSSVariables(theme);
    localStorage.setItem('ppgn-theme', JSON.stringify(theme));
  }, [theme]);

  const toggleMode = () => {
    setTheme((t) => ({ ...t, mode: t.mode === 'dark' ? 'light' : 'dark' }));
  };

  const setThemeFromPalette = (palette) => {
    setTheme((t) => ({
      ...t,
      primary: palette.primary || t.primary,
      secondary: palette.secondary || t.secondary,
      accent: palette.accent || t.accent,
    }));
  };

  const value = useMemo(() => ({ theme, setThemeFromPalette, toggleMode }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);


