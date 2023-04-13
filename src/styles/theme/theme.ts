import { Roboto } from 'next/font/google';
import { createTheme } from '@mui/material/styles';
import { red } from '@mui/material/colors';

export const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  fallback: ['Helvetica', 'Arial', 'sans-serif'],
});

// Create a theme instance.
const theme = createTheme({
  palette: {
    primary: {
      main: '#556cd6',
    },
    secondary: {
      main: '#ff0000',
    },
    error: {
      main: red.A400,
    },
    custom: { 
      electric100: '#F5F6FF',
      electric200: '#E6E8FF',
      electric250: '#B4BBFE',
      electric300: '#6A79FD',
      electric400: '#2137FC',
      electric500: '#0317CE',
      electric600: '#021194',
      electric700: '#020C65',
    },
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    h3: {
      fontWeight: 800,
      fontSize: '2.2rem',
    }
  },
});

export default theme;