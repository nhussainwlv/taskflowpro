import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { ThemeProvider as MUIThemeProvider, createTheme, CssBaseline } from '@mui/material';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('themeMode');
    return (saved === 'light' || saved === 'dark') ? saved : 'light';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode(prev => prev === 'light' ? 'dark' : 'light');
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === 'dark' ? '#4A9EFF' : '#1976d2',
            light: mode === 'dark' ? '#6BB0FF' : '#42a5f5',
            dark: mode === 'dark' ? '#2E7CD6' : '#1565c0',
            contrastText: '#ffffff',
          },
          secondary: {
            main: mode === 'dark' ? '#9C88FF' : '#7B61FF',
            light: mode === 'dark' ? '#B5A6FF' : '#9C88FF',
            dark: mode === 'dark' ? '#7B61FF' : '#5C4BC7',
            contrastText: '#ffffff',
          },
          background: {
            // Background colors with proper contrast for text readability
            // Light mode: Soft off-white to reduce eye strain
            // Dark mode: Deep dark blue for comfortable viewing
            default: mode === 'dark' ? '#0A0E27' : '#FAFBFC',
            paper: mode === 'dark' ? '#151B2E' : '#FFFFFF', // Pure white for cards in light mode
          },
          text: {
            // High contrast text colors for maximum readability
            // Light mode: Near-black for primary, dark gray for secondary
            // Dark mode: Light gray for primary, medium gray for secondary
            primary: mode === 'dark' ? '#E8EAED' : '#1A1A1A', // WCAG AAA compliant
            secondary: mode === 'dark' ? '#9AA0A6' : '#5F6368', // WCAG AA compliant
          },
          divider: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
        },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
          h1: {
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          },
          h2: {
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          },
          h3: {
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.3,
          },
          h4: {
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.4,
          },
          h5: {
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.4,
          },
          h6: {
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.4,
          },
          body1: {
            fontWeight: 400,
            letterSpacing: '-0.011em',
            lineHeight: 1.6,
          },
          body2: {
            fontWeight: 400,
            letterSpacing: '-0.011em',
            lineHeight: 1.5,
          },
          button: {
            fontWeight: 600,
            letterSpacing: '-0.01em',
            textTransform: 'none',
          },
        },
        shape: {
          borderRadius: 12,
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                minHeight: '44px',
                minWidth: '44px',
                touchAction: 'manipulation',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                borderRadius: '12px',
                padding: '10px 24px',
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              },
              contained: {
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                },
              },
            },
          },
          MuiIconButton: {
            styleOverrides: {
              root: {
                minHeight: '44px',
                minWidth: '44px',
                touchAction: 'manipulation',
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: '16px',
                boxShadow: mode === 'dark' 
                  ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.08)',
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
                  '& fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
                  },
                  '&:hover fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: mode === 'dark' ? '#4A9EFF' : '#1976d2',
                  },
                },
                '& .MuiInputLabel-root': {
                  fontWeight: 500,
                },
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                boxShadow: mode === 'dark' 
                  ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.08)',
              },
            },
          },
        },
      }),
    [mode]
  );

  const value = useMemo(() => ({ mode, toggleTheme }), [mode, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  );
}

