import { PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface PaletteOptions {
    custom: {
      electric100: string;
      electric200: string;
      electric250: string;
      electric300: string;
      electric400: string;
      electric500: string;
      electric600: string;
      electric700: string;
    };
  }
}