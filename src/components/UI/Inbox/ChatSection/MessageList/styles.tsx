import { styled } from "@mui/material";

export const MessageList = styled("div")(({}) => ({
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
