import { styled } from "@mui/material";

export const TokenInputContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  justifyContent: "space-between",
  padding: "16px",
}));

export const Input = styled("input")(({ theme }) => ({
  ...theme.typography.ui_base,
  border: "none",
  color: theme.palette.glass900,
  outline: "none",
  maxWidth: "60px",
  "&::placeholder": {
    color: theme.palette.glass400,
  },
}));

export const Balance = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  marginTop: "4px",
}));

export const TokenSection = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text6,
  alignItems: "center",
  color: theme.palette.glass900,
  display: "flex",
  gap: "8px",
}));
