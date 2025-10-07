import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  const theme = {
    isDark,
    toggleTheme,
    colors: isDark
      ? {
          background: '#000',
          text: '#fff',
          section: '#111', 
          input: '#222',
          placeholder: '#aaa',
          button: '#444',
        }
      : {
          background: '#fff',
          text: '#000',
          section: '#f4f6f9', 
          input: '#eee',
          placeholder: '#666',
          button: '#ddd',
        },
  };
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};