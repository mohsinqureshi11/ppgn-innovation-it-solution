import { createContext, useContext, useEffect, useState, useCallback } from 'react';

// Default theme configuration
const defaultTheme = {
  mode: 'light', // 'light' or 'dark'
  primary: '51, 60, 131',     // #333C83 - Dark Blue
  secondary: '242, 74, 114',  // #F24A72 - Pink/Red
  accent: '253, 175, 117',    // #FDAF75 - Orange
  highlight: '234, 234, 127', // #EAEA7F - Yellow
  success: '16, 185, 129',    // #10B981 - Emerald 500
  warning: '245, 158, 11',    // #F59E0B - Amber 500
  danger: '239, 68, 68',      // #EF4444 - Red 500
  info: '59, 130, 246',       // #3B82F6 - Blue 500
};

// Light theme colors
const lightColors = {
  background: '254, 254, 254', // #FEFEFE - Clean White
  surface: '255, 255, 255',   // #FFFFFF - White
  textPrimary: '31, 41, 55',  // #1F2937 - Dark Gray
  textSecondary: '75, 85, 99', // #4B5563 - Gray 600
  border: '229, 231, 235',    // #E5E7EB - Gray 200
};

// Dark theme colors
const darkColors = {
  background: '15, 23, 42',   // #0F172A - Slate 900
  surface: '30, 41, 59',     // #1E293B - Slate 800
  textPrimary: '249, 250, 251', // #F9FAFB - Gray 50
  textSecondary: '229, 231, 235', // #E5E7EB - Gray 200
  border: '55, 65, 81',      // #374151 - Gray 700
};

// Create context
const ThemeContext = createContext();

// Theme provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check for saved theme in localStorage or use system preference
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('ppgn-theme');
      if (savedTheme) return JSON.parse(savedTheme);
      
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return { ...defaultTheme, mode: prefersDark ? 'dark' : 'light' };
    }
    return defaultTheme;
  });

  // Apply theme to document
  const applyTheme = useCallback((themeObj) => {
    if (typeof document === 'undefined') return;
    
    const root = document.documentElement;
    const colors = themeObj.mode === 'dark' ? darkColors : lightColors;
    
    // Apply theme colors as CSS variables
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // Apply theme colors from theme object
    Object.entries(themeObj).forEach(([key, value]) => {
      if (key !== 'mode' && value) {
        root.style.setProperty(`--color-${key}`, value);
      }
    });
    
    // Set data-theme attribute
    root.setAttribute('data-theme', themeObj.mode);
    
    // Add/remove dark class
    if (themeObj.mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('ppgn-theme', JSON.stringify(themeObj));
    }
  }, []);

  // Apply theme on mount and when theme changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  // Toggle between light and dark mode
  const toggleMode = useCallback(() => {
    setTheme(prev => ({
      ...prev,
      mode: prev.mode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  // Set a specific color
  const setColor = useCallback((color, value) => {
    if (Object.keys(defaultTheme).includes(color)) {
      setTheme(prev => ({
        ...prev,
        [color]: value,
      }));
    }
  }, []);

  // Set the entire theme
  const setCustomTheme = useCallback((customTheme) => {
    setTheme(prev => ({
      ...defaultTheme,
      ...prev,
      ...customTheme,
    }));
  }, []);

  // Reset to default theme
  const resetTheme = useCallback(() => {
    setTheme(defaultTheme);
  }, []);

  // Check if dark mode is active
  const isDarkMode = theme.mode === 'dark';

  // Handle system preference changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      // Only update if user hasn't explicitly set a preference
      const savedTheme = localStorage.getItem('ppgn-theme');
      if (!savedTheme) {
        setTheme(prev => ({
          ...prev,
          mode: e.matches ? 'dark' : 'light',
        }));
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDarkMode,
        toggleMode,
        setColor,
        setTheme: setCustomTheme,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
