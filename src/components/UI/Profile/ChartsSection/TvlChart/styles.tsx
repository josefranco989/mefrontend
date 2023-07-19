import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const TopSection = styled("div")(({}) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "33px",
  minHeight: "3.5em",
}));

export const DataTypes = styled("div")(({}) => ({
  display: "flex",
  gap: "33px",
}));

export const DataValueSection = styled("div")(({}) => ({
  display: "flex",
  gap: "8px",
}));

export const Value = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.glass900,
}));

interface ChangeProps {
  isPositive: boolean;
}

export const Change = styled("div", {
  shouldForwardProp: prop => prop !== "isPositive",
})<ChangeProps>(({ theme, isPositive }) => ({
  ...theme.typography.ui_text5,
  color: isPositive ? theme.palette.green400 : theme.palette.red400,
}));

export const DataLabel = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignItems: "center",
  color: theme.palette.glass600,
  display: "flex",
  gap: "5px",
  marginTop: "9px",
}));

export const TimeFrames = styled("div")(({}) => ({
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

export const ChartOverlay = styled("div")(({}) => ({
  position: "absolute",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 100,
  inset: 0,
  backdropFilter: "blur(1px)",
  width: "100%",
}));

export const OverlayContent = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gridGap: "8px",
  "& > img": {
    height: "45px",
    width: "45px",
  },
}));

export const OverlayTitle = styled("div")(({ theme }) => ({
  ...theme.typography.p_text5,
}));

export const OverlayDescription = styled("div")(({ theme }) => ({
  ...theme.typography.p_sm,
}));
