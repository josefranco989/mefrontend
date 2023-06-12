import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Container = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  borderBottom: `1px solid ${theme.palette.glass200}`,
  display: "flex",
  height: "80px",
  justifyContent: "space-between",
  left: 0,
  paddingInline: "16px",
  position: "fixed",
  top: 0,
  // width: "100%",
  width: "100vw",
  zIndex: 100,
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    paddingInline: "32px",
  },
}));

export const Right = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "flex-end",
  gap: "26px",
  width: "250px",
}));

export const Inbox = styled("div")(({ theme }) => ({
  alignItems: "center",
  cursor: "pointer",
  display: "flex",
  position: "relative",
}));

export const Unread = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignItems: "center",
  background: theme.palette.red400,
  borderRadius: "100px",
  color: theme.palette.glass0,
  display: "flex",
  height: "20px",
  justifyContent: "center",
  position: "absolute",
  right: "-8px",
  top: "-6px",
  width: "20px",
}));

export const ButtonContainer = styled("div")(({ theme }) => ({
  position: "relative",
}));
