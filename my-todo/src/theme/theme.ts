import { createTheme } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";

export type ThemeMode = 'light' | 'dark'

export const lightTheme: Theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
        main: '#b65cf7',
        dark: '#9a1bf5',
        light: '#ce98f5',
        contrastText: '#ffffff'
    },
    secondary: {
        main: '#55fa5d',
        dark: '#11fa1d',
        light: '#b1fcb5',
        contrastText: '#ffffff'
    },
    background: {
        default: '#ffffff',
        paper: '#f8f9fa'
    },
    text: {
        primary: '#6b7785',
        secondary: '#27354a'
    },
    divider: '#e2e8f0',
    error: {
        main: '#ed2f2f',
        dark: '#d02424',
        light: '#ff6b6b',
        contrastText: '#ffffff'
    },
    action: {
        hover: '#f9f1f1',
    }
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
})

export const darkTheme: Theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#b65cf7',
      dark: '#9a1bf5',
      light: '#ce98f5',
      contrastText: '#ffffff'
    },
    secondary: {
        main: '#55fa5d',
        dark: '#11fa1d',
        light: '#b1fcb5',
    },
    background: {
      default: '#0f232a',
      paper: '#1a323b'
    },
    text: {
      primary: '#ffffff',
      secondary: '#e0e0e0'
    },
    divider: '#263238',
    error: {
      main: '#ed2f2f',
      dark: '#d02424',
      light: '#ff6b6b',
      contrastText: '#ffffff'
    },
    action: {
      hover: '#1a323b',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
})

export const getTheme = (mode: ThemeMode): Theme => {
  return mode === 'light' ? lightTheme : darkTheme
}