import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const MessageList = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  height: "100%",
  paddingRight: "12px",
  overflowY: "scroll",
  "&::-webkit-scrollbar": {
    width: "2px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#AAA",
    borderRadius: "10px",
  },
}));
