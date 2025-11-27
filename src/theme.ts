import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0b3fa0',
      light: '#70b3d4',
      dark: '#2d76d8',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#3884e4',
      light: '#70b3d4',
      dark: '#0b3fa0',
      contrastText: '#ffffff',
    },
    error: {
      main: '#e76f51',
      light: '#f4a261',
      dark: '#d35a41',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#e9c46a',
      light: '#f1dca7',
      dark: '#caa53d',
      contrastText: '#ffffff',
    },
    info: {
      main: '#70b3d4',
      light: '#a8d5d1',
      dark: '#2d76d8',
      contrastText: '#ffffff',
    },
    success: {
      main: '#3884e4',
      light: '#70b3d4',
      dark: '#2d76d8',
      contrastText: '#ffffff',
    },
    grey: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    text: {
      primary: '#0b3fa0',
      secondary: '#2d76d8',
      disabled: '#70b3d4',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    divider: '#e2e8f0',
  },
  shape: {
    borderRadius: 12
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(0,0,0,0.02), 0px 1px 2px rgba(0,0,0,0.04)',
    '0px 3px 6px rgba(0,0,0,0.03), 0px 2px 4px rgba(0,0,0,0.05)',
    '0px 4px 8px rgba(0,0,0,0.04), 0px 3px 6px rgba(0,0,0,0.06)',
    '0px 5px 10px rgba(0,0,0,0.05), 0px 4px 8px rgba(0,0,0,0.07)',
    '0px 6px 12px rgba(0,0,0,0.06), 0px 5px 10px rgba(0,0,0,0.08)',
    '0px 7px 14px rgba(0,0,0,0.07), 0px 6px 12px rgba(0,0,0,0.09)',
    '0px 8px 16px rgba(0,0,0,0.08), 0px 7px 14px rgba(0,0,0,0.10)',
    '0px 9px 18px rgba(0,0,0,0.09), 0px 8px 16px rgba(0,0,0,0.11)',
    '0px 10px 20px rgba(0,0,0,0.10), 0px 9px 18px rgba(0,0,0,0.12)',
    '0px 11px 22px rgba(0,0,0,0.11), 0px 10px 20px rgba(0,0,0,0.13)',
    '0px 12px 24px rgba(0,0,0,0.12), 0px 11px 22px rgba(0,0,0,0.14)',
    '0px 13px 26px rgba(0,0,0,0.13), 0px 12px 24px rgba(0,0,0,0.15)',
    '0px 14px 28px rgba(0,0,0,0.14), 0px 13px 26px rgba(0,0,0,0.16)',
    '0px 15px 30px rgba(0,0,0,0.15), 0px 14px 28px rgba(0,0,0,0.17)',
    '0px 16px 32px rgba(0,0,0,0.16), 0px 15px 30px rgba(0,0,0,0.18)',
    '0px 17px 34px rgba(0,0,0,0.17), 0px 16px 32px rgba(0,0,0,0.19)',
    '0px 18px 36px rgba(0,0,0,0.18), 0px 17px 34px rgba(0,0,0,0.20)',
    '0px 19px 38px rgba(0,0,0,0.19), 0px 18px 36px rgba(0,0,0,0.21)',
    '0px 20px 40px rgba(0,0,0,0.20), 0px 19px 38px rgba(0,0,0,0.22)',
    '0px 21px 42px rgba(0,0,0,0.21), 0px 20px 40px rgba(0,0,0,0.23)',
    '0px 22px 44px rgba(0,0,0,0.22), 0px 21px 42px rgba(0,0,0,0.24)',
    '0px 23px 46px rgba(0,0,0,0.23), 0px 22px 44px rgba(0,0,0,0.25)',
    '0px 24px 48px rgba(0,0,0,0.24), 0px 23px 46px rgba(0,0,0,0.26)',
    '0px 25px 50px rgba(0,0,0,0.25), 0px 24px 48px rgba(0,0,0,0.27)'
  ],
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700
    },
    h2: {
      fontWeight: 700
    },
    h3: {
      fontWeight: 700
    },
    h4: {
      fontWeight: 600
    },
    h5: {
      fontWeight: 600
    },
    h6: {
      fontWeight: 600
    },
    button: {
      fontWeight: 600,
      textTransform: 'none'
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          transition: 'all 0.2s ease-in-out',
          fontWeight: 600,
          '&:hover': {
            transform: 'translateY(-2px)'
          }
        },
        contained: {
          boxShadow: '0px 4px 12px rgba(46, 116, 181, 0.2)'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.04)',
          backgroundColor: '#ffffff'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12
        },
        elevation1: {
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.04)'
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: 2
            }
          }
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '16px',
          borderBottom: '1px solid #eee6d8'
        },
        head: {
          fontWeight: 600,
          backgroundColor: '#faf7f2'
        }
      }
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 'none',
          '& .MuiDataGrid-cell': {
            borderBottom: '1px solid #eee6d8'
          },
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: '#faf7f2',
            fontWeight: 600
          }
        }
      }
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          height: 8
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16
        }
      }
    }
  }
}); 