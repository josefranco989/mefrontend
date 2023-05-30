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

export const ButtonWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",

  "& button": {
    borderRadius: "40px",
  },
}));

export const DataLabel = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignItems: "center",
  color: theme.palette.glass600,
  display: "flex",
  justifyContent: "space-between",
  gap: "5px",
  marginTop: "9px",
}));

export const TokenSwapContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  padding: "32px 16px",
}));
