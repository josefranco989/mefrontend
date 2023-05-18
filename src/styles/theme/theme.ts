import { Roboto, Manrope } from "next/font/google";
import { createTheme } from "@mui/material/styles";
import { red } from "@mui/material/colors";

export const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

export const manrope = Manrope({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

const defaultFontFamily = manrope.style.fontFamily;

const colorsPalette = {
  electric100: "#F5F6FF",
  electric200: "#E6E8FF",
  electric250: "#B4BBFE",
  electric300: "#6A79FD",
  electric400: "#2137FC",
  electric500: "#0317CE",
  electric600: "#021194",
  electric700: "#020C65",
  glass0: "#FFFFFF",
  glass100: "#F8FAFC",
  glass200: "#F1F4F9",
  glass300: "#E4EAF1",
  glass400: "#778FAD",
  glass500: "#587393",
  glass600: "#364A63",
  glass700: "#1C2C40",
  glass800: "#14202E",
  glass900: "#05070B",
  green100: "#F6FEF7",
  green200: "#7ECE86",
  green300: "#1AB229",
  green400: "#0FA41E",
  red100: "#FFF5F5",
  red200: "#FECDCF",
  red300: "#FC7377",
  red400: "#FA0F17",
  yellow100: "#FFFBF5",
  yellow200: "#FFE8BD",
  yellow300: "#FFCA66",
  yellow400: "#FFB01A",
  black: "#000",
  gray1: "#222222",
  gray2: "#444444",
  gray3: "#666666",
  gray4: "#888888",
  gray5: "#999999",
  gray6: "#D9D9D9",
  gray7: "#DDDDDD",
  gray8: "#F4F4F4",
  gray9: "#FAFAFA",
  white: "#FFF",
};

// Create a theme instance.
const theme = createTheme({
  palette: {
    electric100: "#F5F6FF",
    electric200: "#E6E8FF",
    electric250: "#B4BBFE",
    electric300: "#6A79FD",
    electric400: "#2137FC",
    electric500: "#0317CE",
    electric600: "#021194",
    electric700: "#020C65",
    glass0: "#FFFFFF",
    glass100: "#F8FAFC",
    glass200: "#F1F4F9",
    glass300: "#E4EAF1",
    glass400: "#778FAD",
    glass500: "#587393",
    glass600: "#364A63",
    glass700: "#1C2C40",
    glass800: "#14202E",
    glass900: "#05070B",
    green100: "#F6FEF7",
    green200: "#7ECE86",
    green300: "#1AB229",
    green400: "#0FA41E",
    red100: "#FFF5F5",
    red200: "#FECDCF",
    red300: "#FC7377",
    red400: "#FA0F17",
    yellow100: "#FFFBF5",
    yellow200: "#FFE8BD",
    yellow300: "#FFCA66",
    yellow400: "#FFB01A",
    black: "#000",
    gray1: "#222222",
    gray2: "#444444",
    gray3: "#666666",
    gray4: "#888888",
    gray5: "#999999",
    gray6: "#D9D9D9",
    gray7: "#DDDDDD",
    gray8: "#F4F4F4",
    gray9: "#FAFAFA",
    white: "#FFF",
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: "white",
        },
      },
    },
  },
  typography: {
    fontFamily: manrope.style.fontFamily,
    // Default UI typography
    text1: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "64px",
      fontWeight: 500,
    },
    text2: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "40px",
      fontWeight: 500,
    },
    text3: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "24px",
      fontWeight: 500,
    },
    text4: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "20px",
      fontWeight: 600,
    },
    text5: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "16px",
      fontWeight: 600,
    },
    text6: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "14px",
      fontWeight: 600,
    },
    base: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "16px",
      fontWeight: 400,
    },
    sm: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "14px",
      fontWeight: 400,
    },
    xs: {
      fontStyle: "normal",
      lineHeight: "100%",
      fontSize: "12px",
      fontWeight: 400,
    },
    // From here, paragraph typography
    text1Paragraph: {
      fontStyle: "normal",
      fontSize: "64px",
      fontWeight: 500,
      lineHeight: "140%",
    },
    text2Paragraph: {
      fontStyle: "normal",
      fontSize: "40px",
      fontWeight: 500,
      lineHeight: "140%",
    },
    text3Paragraph: {
      fontStyle: "normal",
      fontSize: "24px",
      fontWeight: 500,
      lineHeight: "140%",
    },
    text4Paragraph: {
      fontStyle: "normal",
      fontSize: "20px",
      fontWeight: 600,
      lineHeight: "140%",
    },
    text5Paragraph: {
      fontStyle: "normal",
      fontSize: "16px",
      fontWeight: 600,
      lineHeight: "20px",
    },
    text6Paragraph: {
      fontStyle: "normal",
      fontSize: "14px",
      fontWeight: 600,
      lineHeight: "140%",
    },
    baseParagraph: {
      fontStyle: "normal",
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: "24px",
    },
    smParagraph: {
      fontStyle: "normal",
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: "140%",
    },
    xsParagraph: {
      fontStyle: "normal",
      fontSize: "12px",
      fontWeight: 400,
      lineHeight: "140%",
    },
  },
});

export default theme;
