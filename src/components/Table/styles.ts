import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const TableContainer = styled("div")(() => ({
  overflowX: "auto",
  // width: "95vw",
  width: "100%",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const Table = styled("table")(() => ({
  borderCollapse: "collapse",
  width: "1000px",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const HeaderRow = styled("tr")(({ theme }) => ({
  background: theme.palette.glass100,
  width: "100%",
}));

export const TableHeader = styled("th")(() => ({
  paddingBlock: "21px",
}));

export const Menu = styled("div")(() => ({
  background: "#FFF",
  boxShadow: "1px 4px 10px rgba(0, 0, 0, 0.15)",
  borderRadius: "4px",
  color: "#000",
  cursor: "default",
  padding: "16px",
  position: "absolute",
  right: 0,
  top: 20,
}));

export const Timeframe = styled("div")(() => ({
  alignItems: "center",
  cursor: "pointer",
  display: "flex",
  marginLeft: "5px",
  position: "relative",
}));
