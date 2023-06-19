import { styled } from "@mui/material/styles";

export const Banner = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.electric100,
  display: "flex",
  height: "40px",
  justifyContent: "center",
  left: 0,
  position: "fixed",
  top: "80px",
  width: "100%",
  zIndex: 99,
  "& a": {
    ...theme.typography.ui_xs,
    color: theme.palette.glass900,
    paddingLeft: "16px",
    "&:hover": {
      textDecoration: "underline",
    },
  },
}));

export const Link = styled("a")(({ theme }) => ({
  textDecoration: "none",
  color: theme.palette.glass900,
  paddingLeft: "16px",
}));

export const CloseContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  height: "32px",
  justifyContent: "center",
  position: "absolute",
  right: "16px",
  transition: "background 0.3s ease",
  width: "32px",
  "&:hover": {
    background: theme.palette.glass0,
  },
}));
