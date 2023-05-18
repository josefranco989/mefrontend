import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const ServicesWrapper = styled("div")(({ theme }) => ({
  width: "100%",
  padding: "0px 16px 40px 16px",
  marginBottom: "40px",
  paddingBottom: "40px",
  borderBottom: `1px solid ${theme.palette.glass300}`,
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    padding: "0px 0px 40px 0px",
  },
}));

export const ServiceDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const ServiceHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
}));
