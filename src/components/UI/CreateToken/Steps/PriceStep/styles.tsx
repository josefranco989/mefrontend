import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const ProfileWrapper = styled("div")(({ theme }) => ({}));

export const ProfileHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
}));

export const ProfileDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const Separator = styled("div")(({ theme }) => ({
  border: "none",
  backgroundColor: theme.palette.glass300,
  width: "100%",
  marginTop: "24px",
  height: "1px",
}));

export const InputContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "24px",
  gap: "16px",
}));

export const PricingModelContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
}));

export const ButtonWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",

  "& button": {
    borderRadius: "40px",
  },
}));
