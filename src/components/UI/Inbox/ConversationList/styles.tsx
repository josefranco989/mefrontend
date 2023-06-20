import { styled } from "@mui/material";

export const ZeroConvTileContainer = styled("div")(({ theme }) => ({
  height: "89px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderBottom: `1px solid ${theme.palette.glass300}`,
}));

export const ZeroConvTile = styled("div")(({ theme }) => ({
  color: theme.palette.glass400,
}));

export const ConversationTiles = styled("div")(({}) => ({
  overflowY: "scroll",
  "&::-webkit-scrollbar": {
    width: "2px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#AAA",
    borderRadius: "10px",
  },
}));
