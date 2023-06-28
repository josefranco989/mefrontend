import { styled } from "@mui/material";

export const OuterWrapper = styled("div")(({}) => ({
  width: "320px",
}));

export const SecSidebarContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  alignItems: "flex-start",
}));

export const ButtonWrapper = styled("button")(({ theme }) => ({
  background: "none",
  border: "none",
  padding: "0",
  display: "flex",
  alignItems: "center",
  color: theme.palette.glass400,
  ...theme.typography.ui_text3,
  cursor: "pointer",
  "&.selected": {
    color: theme.palette.glass900,
  },
}));
