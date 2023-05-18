import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const ServicesWrapper = styled("div")(({ theme }) => ({}));

export const ServicesHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
}));

export const ServicesDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
  lineHeight: "140%",
}));

export const Separator = styled("div")(({ theme }) => ({
  border: "none",
  backgroundColor: theme.palette.glass300,
  width: "100%",
  marginTop: "24px",
  height: "1px",
}));
