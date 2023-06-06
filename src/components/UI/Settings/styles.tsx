import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const Content = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
}));

export const Heading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text2,
  color: theme.palette.glass900,
  width: "100%",
  marginTop: "40px",
  marginBottom: "16px",
}));

export const ComponentSection = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
  },
}));

export const ComponentWrapper = styled("div")(({ theme }) => ({
  width: "min(437px, 100%)",
}));
