import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Header = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  display: "flex",
  justifyContent: "space-between",
  padding: "20px 12px",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    padding: "25px 16px",
  },
}));

export const HeaderLeft = styled("div")(({}) => ({
  alingItems: "center",
  display: "flex",
  gap: "8px",
}));

export const Caret = styled("img")(({}) => ({
  cursor: "pointer",
  marginRight: "17px",
  "-webkit-transform": "scaleX(-1)",
  transform: "scaleX(-1)",
}));

export const AvatarWrapper = styled("button")(({}) => ({
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "40px",
  width: "40px",
  background: "transparent",
  border: "none",
  outline: "none",
}));

export const NameAndSymbol = styled("div")(({}) => ({
  alignSelf: "center",
  display: "flex",
  flexDirection: "column",
}));

export const HeaderRight = styled("div")(({}) => ({
  display: "flex",
  gap: "8px",
}));
