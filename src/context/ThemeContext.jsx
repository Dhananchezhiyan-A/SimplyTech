import { createContext, useContext, useMemo } from 'react';

const ThemeContext = createContext(null);

const theme = {
  colors: {
    primary: '#6E77DF',
    secondary: '#36B7A4',
    accent: '#EEF1FF',
    background: '#FFFFFF',
    text: '#1F2937',
  },
};

export const ThemeProvider = ({ children }) => {
  const value = useMemo(() => ({ theme }), []);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
