import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { buildTheme, ROLES } from '../theme/themes';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [role, setRole] = useState(ROLES.CUSTOMER);
  const [colorScheme, setColorScheme] = useState(systemScheme || 'light');

  // Keep in sync with system preference unless user overrides
  useEffect(() => {
    setColorScheme(systemScheme || 'light');
  }, [systemScheme]);

  const theme = buildTheme(role, colorScheme);

  const applyRole = useCallback((newRole) => {
    setRole(newRole);
  }, []);

  const toggleColorScheme = useCallback(() => {
    setColorScheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, applyRole, toggleColorScheme, colorScheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
