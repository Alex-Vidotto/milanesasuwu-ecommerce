import { createTheme } from '@mui/material';

const gold = '#C9A84C';
const goldDark = '#8B6914';
const goldLight = '#E2C97E';
const bgDark = '#0A0A0F';
const surface = '#13131A';
const textPrimary = '#E8E8E8';
const textSecondary = '#9E9E9E';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: gold,
      dark: goldDark,
      light: goldLight,
      contrastText: '#0A0A0F',
    },
    secondary: {
      main: goldLight,
      dark: gold,
      contrastText: '#0A0A0F',
    },
    background: {
      default: bgDark,
      paper: surface,
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
    error: {
      main: '#CF6679',
    },
    success: {
      main: '#4CAF50',
    },
    divider: 'rgba(201, 168, 76, 0.2)',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '0.04em',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '0.03em',
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '0.02em',
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '0.02em',
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: bgDark,
          color: textPrimary,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(10, 10, 15, 0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(201, 168, 76, 0.35)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.4)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(201, 168, 76, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            border: '1px solid rgba(201, 168, 76, 0.5)',
            boxShadow: '0 12px 40px rgba(201, 168, 76, 0.15)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(201, 168, 76, 0.2)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${gold} 0%, ${goldDark} 100%)`,
          color: '#0A0A0F',
          fontWeight: 700,
          boxShadow: '0 4px 15px rgba(201, 168, 76, 0.3)',
          '&:hover': {
            background: `linear-gradient(135deg, ${goldLight} 0%, ${gold} 100%)`,
            boxShadow: '0 6px 25px rgba(201, 168, 76, 0.45)',
            transform: 'translateY(-1px)',
          },
        },
        outlinedPrimary: {
          borderColor: 'rgba(201, 168, 76, 0.5)',
          color: gold,
          '&:hover': {
            borderColor: gold,
            background: 'rgba(201, 168, 76, 0.08)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: 'rgba(255, 255, 255, 0.03)',
            '& fieldset': {
              borderColor: 'rgba(201, 168, 76, 0.25)',
              transition: 'border-color 0.25s ease',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(201, 168, 76, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: gold,
            },
          },
          '& .MuiInputLabel-root': {
            color: textSecondary,
            '&.Mui-focused': {
              color: gold,
            },
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(201, 168, 76, 0.15)',
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        colorSecondary: {
          backgroundColor: gold,
          color: '#0A0A0F',
          fontWeight: 700,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(201, 168, 76, 0.15)',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: gold,
        },
      },
    },
  },
});

export default theme;
