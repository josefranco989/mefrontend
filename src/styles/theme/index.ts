import { CSSProperties } from "react";

export const breakpoints = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1240,
  xl: 1800,
};

type ColorVariant =
  | "electric100"
  | "electric200"
  | "electric250"
  | "electric300"
  | "electric400"
  | "electric500"
  | "electric600"
  | "electric700"
  | "glass0"
  | "glass100"
  | "glass200"
  | "glass300"
  | "glass400"
  | "glass500"
  | "glass600"
  | "glass700"
  | "glass800"
  | "glass900"
  | "green100"
  | "green200"
  | "green300"
  | "green400"
  | "red100"
  | "red200"
  | "red300"
  | "red400"
  | "yellow100"
  | "yellow200"
  | "yellow300"
  | "yellow400"
  | "black"
  | "gray1"
  | "gray2"
  | "gray3"
  | "gray4"
  | "gray5"
  | "gray6"
  | "gray7"
  | "gray8"
  | "gray9"
  | "white";

type TypographyVariant =
  | "ui_text1"
  | "ui_text2"
  | "ui_text3"
  | "ui_text4"
  | "ui_text5"
  | "ui_text6"
  | "ui_base"
  | "sm"
  | "xs";

// eslint-disable-next-line
type ColorVariantMap = { [key in ColorVariant]: string };
// eslint-disable-next-line
type TypographyVariantMap = { [key in TypographyVariant]: CSSProperties };

export type MeTokensTheme = {
  color: ColorVariantMap;
  typography: {
    paragraph: TypographyVariantMap;
    ui: TypographyVariantMap;
  };
};

export const color: ColorVariantMap = {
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

export const paragraph: TypographyVariantMap = {
  ui_text1: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "64px",
    fontWeight: 500,
    lineHeight: "140%",
  },
  ui_text2: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "40px",
    fontWeight: 500,
    lineHeight: "140%",
  },
  ui_text3: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "24px",
    fontWeight: 500,
    lineHeight: "140%",
  },
  ui_text4: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "140%",
  },
  ui_text5: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "20px",
  },
  ui_text6: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "140%",
  },
  ui_base: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "24px",
  },
  sm: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "140%",
  },
  xs: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "140%",
  },
};

export const ui: TypographyVariantMap = {
  ui_text1: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "64px",
    fontWeight: 500,
    lineHeight: "100%",
  },
  ui_text2: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "40px",
    fontWeight: 500,
    lineHeight: "100%",
  },
  ui_text3: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "24px",
    fontWeight: 500,
    lineHeight: "100%",
  },
  ui_text4: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "100%",
  },
  ui_text5: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "100%",
  },
  ui_text6: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "100%",
  },
  ui_base: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "100%",
  },
  sm: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "100%",
  },
  xs: {
    fontFamily: "Manrope",
    fontStyle: "normal",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "100%",
  },
};

export const theme: MeTokensTheme = {
  color,
  typography: {
    paragraph,
    ui,
  },
};
