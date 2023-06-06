import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const ChatContainer = styled("div")(({ theme }) => ({
  height: "100%",
  background: "white",
  padding: "0",
  [`@media(min-width: calc(${Breakpoints.sm}px))`]: {
    margin: "40px 10px 0 10px",
  },
}));

export const InnerContainer = styled("div")(({ theme }) => ({
  display: "flex",
  height: "100%",
  flexDirection: "column",
  justifyContent: "flex-start",
}));

export const ChatSection = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  height: "calc(100% - 97px - 90px)",
  position: "relative",
}));
