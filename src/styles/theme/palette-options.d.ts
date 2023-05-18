// Import the PaletteOptions interface from the Material-UI library's styles module
import { PaletteOptions } from "@mui/material/styles";

// Declare a new property for the PaletteOptions interface

declare module "@mui/material/styles" {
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
  interface TypographyVariants {
    // Define additional font styles and properties
    fontStyle: string;
    text1: React.CSSProperties;
    text2: React.CSSProperties;
    text3: React.CSSProperties;
    text4: React.CSSProperties;
    text5: React.CSSProperties;
    text6: React.CSSProperties;
    base: React.CSSProperties;
    sm: React.CSSProperties;
    xs: React.CSSProperties;
    text1Paragraph: React.CSSProperties;
    text2Paragraph: React.CSSProperties;
    text3Paragraph: React.CSSProperties;
    text4Paragraph: React.CSSProperties;
    text5Paragraph: React.CSSProperties;
    text6Paragraph: React.CSSProperties;
    baseParagraph: React.CSSProperties;
    smParagraph: React.CSSProperties;
    xsParagraph: React.CSSProperties;
  }

  // Allow configuration using `createTheme`
  interface TypographyVariantsOptions {
    fontStyle?: string;
    text1?: React.CSSProperties;
    text2?: React.CSSProperties;
    text3?: React.CSSProperties;
    text4?: React.CSSProperties;
    text5?: React.CSSProperties;
    text6?: React.CSSProperties;
    base?: React.CSSProperties;
    sm?: React.CSSProperties;
    xs?: React.CSSProperties;
    text1Paragraph?: React.CSSProperties;
    text2Paragraph?: React.CSSProperties;
    text3Paragraph?: React.CSSProperties;
    text4Paragraph?: React.CSSProperties;
    text5Paragraph?: React.CSSProperties;
    text6Paragraph?: React.CSSProperties;
    baseParagraph?: React.CSSProperties;
    smParagraph?: React.CSSProperties;
    xsParagraph?: React.CSSProperties;
  }
}

// Declare a new property for the TypographyPropsVariantOverrides interface
// This is used to specify which values are allowed for the `variant` prop of the `Typography` component
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    // Allow the new variants defined in the TypographyVariants interface
    fontStyle: true;
    text1: true;
    text2: true;
    text3: true;
    text4: true;
    text5: true;
    text6: true;
    base: true;
    sm: true;
    xs: true;
    text1Paragraph: true;
    text2Paragraph: true;
    text3Paragraph: true;
    text4Paragraph: true;
    text5Paragraph: true;
    text6Paragraph: true;
    baseParagraph: true;
    smParagraph: true;
    xsParagraph: true;
  }
}
