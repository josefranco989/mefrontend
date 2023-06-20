// Import the PaletteOptions interface from the Material-UI library's styles module
// eslint-disable-next-line
import { PaletteOptions } from "@mui/material/styles";

// Declare a new property for the PaletteOptions interface

declare module "@mui/material/styles" {
  // eslint-disable-next-line
  interface Palette {
    // Define additional color options
    electric100: string;
    electric200: string;
    electric250: string;
    electric300: string;
    electric400: string;
    electric500: string;
    electric600: string;
    electric700: string;
    glass0: string;
    glass100: string;
    glass200: string;
    glass300: string;
    glass400: string;
    glass500: string;
    glass600: string;
    glass700: string;
    glass800: string;
    glass900: string;
    green100: string;
    green200: string;
    green300: string;
    green400: string;
    red100: string;
    red200: string;
    red300: string;
    red400: string;
    yellow100: string;
    yellow200: string;
    yellow300: string;
    yellow400: string;
    black: string;
    gray1: string;
    gray2: string;
    gray3: string;
    gray4: string;
    gray5: string;
    gray6: string;
    gray7: string;
    gray8: string;
    gray9: string;
    white: string;
  }

  // eslint-disable-next-line
  interface PaletteOptions {
    // Define additional color options
    electric100: string;
    electric200: string;
    electric250: string;
    electric300: string;
    electric400: string;
    electric500: string;
    electric600: string;
    electric700: string;
    glass0: string;
    glass100: string;
    glass200: string;
    glass300: string;
    glass400: string;
    glass500: string;
    glass600: string;
    glass700: string;
    glass800: string;
    glass900: string;
    green100: string;
    green200: string;
    green300: string;
    green400: string;
    red100: string;
    red200: string;
    red300: string;
    red400: string;
    yellow100: string;
    yellow200: string;
    yellow300: string;
    yellow400: string;
    black: string;
    gray1: string;
    gray2: string;
    gray3: string;
    gray4: string;
    gray5: string;
    gray6: string;
    gray7: string;
    gray8: string;
    gray9: string;
    white: string;
  }

  // Declare a new property for the TypographyVariants interface
  // eslint-disable-next-line
  interface TypographyVariants {
    // Define additional font styles and properties
    fontStyle: string;
    ui_text1: React.CSSProperties;
    ui_text2: React.CSSProperties;
    ui_text3: React.CSSProperties;
    ui_text4: React.CSSProperties;
    ui_text5: React.CSSProperties;
    ui_text6: React.CSSProperties;
    ui_base: React.CSSProperties;
    ui_sm: React.CSSProperties;
    ui_xs: React.CSSProperties;
    // Paragraph
    p_text1: React.CSSProperties;
    p_text2: React.CSSProperties;
    p_text3: React.CSSProperties;
    p_text4: React.CSSProperties;
    p_text5: React.CSSProperties;
    p_text6: React.CSSProperties;
    p_base: React.CSSProperties;
    p_sm: React.CSSProperties;
    p_xs: React.CSSProperties;
  }

  // Allow configuration using `createTheme`
  // eslint-disable-next-line
  interface TypographyVariantsOptions {
    // UI
    fontStyle?: string;
    ui_text1?: React.CSSProperties;
    ui_text2?: React.CSSProperties;
    ui_text3?: React.CSSProperties;
    ui_text4?: React.CSSProperties;
    ui_text5?: React.CSSProperties;
    ui_text6?: React.CSSProperties;
    ui_base?: React.CSSProperties;
    ui_sm?: React.CSSProperties;
    ui_xs?: React.CSSProperties;
    // Paragraph
    p_text1?: React.CSSProperties;
    p_text2?: React.CSSProperties;
    p_text3?: React.CSSProperties;
    p_text4?: React.CSSProperties;
    p_text5?: React.CSSProperties;
    p_text6?: React.CSSProperties;
    p_base?: React.CSSProperties;
    p_sm?: React.CSSProperties;
    p_xs?: React.CSSProperties;
  }
}

// Declare a new property for the TypographyPropsVariantOverrides interface
// This is used to specify which values are allowed for the `variant` prop of the `Typography` component
declare module "@mui/material/Typography" {
  // eslint-disable-next-line
  interface TypographyPropsVariantOverrides {
    // Allow the new variants defined in the TypographyVariants interface
    fontStyle: true;
    ui_text1: true;
    ui_text2: true;
    ui_text3: true;
    ui_text4: true;
    ui_text5: true;
    ui_text6: true;
    ui_base: true;
    ui_sm: true;
    ui_xs: true;
    p_text1: true;
    p_text2: true;
    p_text3: true;
    p_text4: true;
    p_text5: true;
    p_text6: true;
    p_base: true;
    p_sm: true;
    p_xs: true;
  }
}
