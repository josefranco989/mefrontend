import { styled } from "@mui/material";

export const ModalContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: "#FFFFFF",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "40px",
}));

export const CreatingText = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
  color: theme.palette.glass900,
  marginTop: "48px",
  textAlign: "center",
}));

export const Caption = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  alignItems: "center",
  color: theme.palette.glass600,
  display: "flex",
  fontSize: "16px",
  marginTop: "24px",
  textAlign: "center",
}));
