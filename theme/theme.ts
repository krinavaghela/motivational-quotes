import { createTheme, Theme } from '@mui/material/styles';

// Light theme
export const lightTheme: Theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6c63ff',
      light: '#928bff',
      dark: '#4b42d1',
    },
    secondary: {
      main: '#ff6f91',
      light: '#ff94ac',
      dark: '#e05274',
    },
    background: {
      default: '#f9f7ff',
      paper: '#ffffff',
    },
    text: {
      primary: '#2b2250',
      secondary: '#6b648d',
    },
  },
  typography: {
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 18px 30px rgba(108, 99, 255, 0.12)',
          border: '1px solid rgba(108, 99, 255, 0.08)',
          backgroundImage: 'linear-gradient(145deg, #ffffff 0%, #f3f1ff 100%)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          padding: '10px 24px',
          borderRadius: 999,
        },
        contained: {
          color: '#ffffff',
          backgroundImage: 'linear-gradient(135deg, #6c63ff 0%, #ff6f91 100%)',
          boxShadow: '0 16px 30px rgba(108, 99, 255, 0.25)',
          '&:hover': {
            backgroundImage: 'linear-gradient(135deg, #5a52f1 0%, #ff5f85 100%)',
            boxShadow: '0 18px 34px rgba(108, 99, 255, 0.35)',
          },
        },
        outlined: {
          color: '#4b42d1',
          borderColor: 'rgba(108, 99, 255, 0.4)',
          '&:hover': {
            borderColor: 'rgba(108, 99, 255, 0.65)',
            backgroundColor: 'rgba(108, 99, 255, 0.08)',
          },
        },
        text: {
          color: '#4b42d1',
          '&:hover': {
            backgroundColor: 'rgba(108, 99, 255, 0.08)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#6c63ff',
          '&:hover': {
            backgroundColor: 'rgba(108, 99, 255, 0.08)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 18px 40px rgba(43, 34, 80, 0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        filled: {
          backgroundColor: 'rgba(108, 99, 255, 0.12)',
          color: '#4b42d1',
        },
      },
    },
  },
});

// Dark theme
export const darkTheme: Theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
      light: '#e3f2fd',
      dark: '#42a5f5',
    },
    secondary: {
      main: '#ce93d8',
      light: '#f3e5f5',
      dark: '#ab47bc',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
  typography: {
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          padding: '10px 24px',
        },
        contained: {
          color: '#ffffff',
          backgroundColor: '#90caf9',
          '&:hover': {
            backgroundColor: '#42a5f5',
          },
        },
        outlined: {
          color: '#90caf9',
          borderColor: '#90caf9',
          '&:hover': {
            borderColor: '#42a5f5',
            backgroundColor: 'rgba(144, 202, 249, 0.08)',
          },
        },
        text: {
          color: '#90caf9',
          '&:hover': {
            backgroundColor: 'rgba(144, 202, 249, 0.08)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#90caf9',
          '&:hover': {
            backgroundColor: 'rgba(144, 202, 249, 0.08)',
          },
        },
      },
    },
  },
});

