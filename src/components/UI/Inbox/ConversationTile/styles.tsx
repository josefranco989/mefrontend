import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const TileContainer = styled("div")(({ theme }) => ({
  width: "100%",
  display: "flex",
  padding: "20px 8px",
  cursor: "pointer",
  transition: "background 0.3s ease",
  alignItems: "center",
  justifyContent: "space-between",
  "&:not(first-child)": {
    borderTop: `1px solid ${theme.palette.glass300}`,
  },
  "&:last-child": {
    borderBottom: `1px solid ${theme.palette.glass300}`,
  },
  "&:hover": {
    background: theme.palette.glass100,
  },
  "&::-webkit-scrollbar": {
    width: "0px",
  },
  "&.active": {
    background: theme.palette.glass200,
  },
}));

export const ContentContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

export const RightSection = styled("div")(({ theme }) => ({
  display: "flex",
  paddingLeft: "10px",
  height: "100%",
  flexDirection: "column",
  justifyContent: "space-between",
}));
