import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const Content = styled("div")(({ theme }) => ({
  width: "min(672px, 100%)",
}));

export const Section = styled("div")(({ theme }) => ({
  paddingInline: "16px",
  // width: "90vw",
  width: "90%",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    paddingInline: "0px",
  },
}));

export const Heading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text2,
  color: theme.palette.glass900,
  marginBlock: "40px 60px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    marginBottom: "40px",
  },
}));

export const HoldingsHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
  color: theme.palette.glass900,
  marginBottom: "32px",
}));
