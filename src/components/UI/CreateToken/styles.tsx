import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const Container = styled("div")(({ theme }) => ({
  marginBottom: "40px",
  marginTop: "60px",
  width: "100%",
  [`@media (min-width: ${breakpoints.md}px)`]: {
    marginTop: "40px",
    width: "750px",
  },
}));

export const Banner = styled("div")(({ theme }) => ({
  backgroundPosition: "center",
  backgroundSize: "cover",
  borderRadius: "8px",
  height: "240px",
  width: "100%",
}));

export const Divider = styled("div")(({ theme }) => ({
  background: theme.palette.glass300,
  height: "1px",
  marginBottom: "40px",
}));

export const Flex = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
}));

export const Form = styled("div")(({ theme }) => ({
  marginTop: "32px",
}));

export const Heading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
  color: "#000",
  marginBottom: "32px",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    ...theme.typography.ui_text2,
  },
}));

export const Info = styled("div")(({ theme }) => ({
  marginBottom: "32px",
  width: "100%",
  [`@media (min-width: ${breakpoints.md}px)`]: {
    marginBottom: "0px",
    width: "40%",
  },
}));

export const InfoHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
  color: theme.palette.glass900,
  marginBottom: "16px",
}));

export const InfoParagraph = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
}));

export const Inputs = styled("div")(({ theme }) => ({
  width: "100%",
  [`@media (min-width: ${breakpoints.md}px)`]: {
    paddingLeft: "52px",
    width: "60%",
  },
}));

export const Section = styled("section")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  marginBottom: "40px",
  [`@media (min-width: ${breakpoints.md}px)`]: {
    flexDirection: "row",
  },
}));

export const ComponentSection = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  paddingTop: "40px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
  },
}));

export const ComponentWrapper = styled("div")(({ theme }) => ({
  width: "min(437px, 100%)",
}));

export const Content = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
}));
