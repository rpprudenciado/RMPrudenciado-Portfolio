/*
PROGRAM NAME: ThemeContext.jsx
DESCRIPTION: Global Light/Dark theme provider using useReducer and localStorage.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026     Created Light/Dark ThemeProvider context           RMP         
================================================================================
*/
import { useEffect, useReducer } from 'react';
import { ThemeContext } from './themeContextValue';

const THEME_STORAGE_KEY = 'rmp-portfolio-theme';

const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return true;
};

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    case 'SET_THEME':
      return { darkMode: Boolean(action.payload) };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({
    darkMode: getInitialDarkMode(),
  }));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [state.darkMode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
