import { styled } from "@mui/material";

export const TokenSwapContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  padding: "32px 16px",
}));

export const InputSection = styled("div")(({ theme }) => ({
  position: "relative",
}));

export const SwitchContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  height: "40px",
  justifyContent: "center",
  left: "50%",
  position: "absolute",
  top: "50%",
  transform: "translate(-50%, -50%)",
  width: "40px",
}));

export const Switch = styled("img")(({ theme }) => ({
  height: "20px",
  width: "20px",
  userSelect: "none",
}));

export const Insfficientbalance = styled("p")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.red400,
  fontSize: "14px",
  fontWeight: 500,
  marginTop: "8px",
}));

export const Stats = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "32px",
}));

export const Stat = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

export const StatLeft = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
}));
