import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const TopSection = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "33px",
}));

export const DataTypes = styled("div")(({ theme }) => ({
  display: "flex",
  gap: "33px",
}));

export const DataValueSection = styled("div")(({ theme }) => ({
  display: "flex",
  gap: "8px",
}));

export const Value = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.glass900,
}));

export const Change = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.green400,
}));

export const DataLabel = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignItems: "center",
  color: theme.palette.glass600,
  display: "flex",
  gap: "5px",
  marginTop: "9px",
}));

export const TimeFrames = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  margin: "32px auto 0 auto",
  width: "min(100%, 242px)",
  "& > div": {
    cursor: "pointer",
  },
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    margin: "0px",
  },
}));
