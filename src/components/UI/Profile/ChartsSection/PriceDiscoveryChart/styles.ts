import { Typography, TypographyProps, styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const Change = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.green400,
}));

// export const ChartOverlay = styled("div")(() => ({
//   position: "absolute",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   marginBottom: "32px",
//   marginLeft: "32px",
//   zIndex: 100,
//   inset: 0,
// }));

export const DataTypes = styled("div")(() => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  // gap: "33px",
  gap: "20%",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    justifyContent: "space-between",
    flexWrap: "nowrap",
  },
}));

export const DataType = styled("div")(() => ({
  width: "calc(50% - 50px)",
  // marginBottom: "20px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    width: "calc(25% - 50px)",
  },
}));

export const DataLabel = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignItems: "center",
  width: "100%",
  minWidth: "9em",
  color: theme.palette.glass600,
  display: "flex",
  gap: "5px",
  marginTop: "9px",
  position: "relative",
}));

export const LegendColor = styled("div")(() => ({
  height: "8px",
  width: "8px",
  borderRadius: "50%",
  position: "relative",
  // left: "-12px",
}));

export const DataValueSection = styled("div")(() => ({
  display: "flex",
  gap: "8px",
}));

// export const OverlayContent = styled(Typography)<TypographyProps>(({ theme }) => ({
//   ...theme.typography.ui_text5,
//   display: "flex",
//   flexDirection: "column",
//   justifyContent: "center",
//   alignItems: "center",
//   gridGap: "8px",
//   "& > img": {
//     height: "45px",
//     width: "45px",
//   },
// }));

export const Timeframes = styled("div")(() => ({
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

export const TooltipContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass200}`,
  borderRadius: "8px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
}));

export const TooltipItem = styled("div")(() => ({
  display: "flex",
  gap: "6px",
  justifyContent: "flex-start",
  alignItems: "center",
}));

export const TooltipItemLegend = styled("div")(() => ({
  height: "6px",
  width: "6px",
  borderRadius: "50%",
}));

export const TooltipItemKey = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
}));

export const TooltipItemValue = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
}));

export const TooltipFooterSep = styled("div")(({ theme }) => ({
  height: "1px",
  width: "100%",
  backgroundColor: theme.palette.glass200,
}));

export const TopSection = styled("div")(() => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "33px",
  minHeight: "3.5em",
}));

export const Value = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.glass900,
}));

export const Title = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_text5,
}));

export const Description = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_sm,
}));

// export const useAreaChartStyles = createUseStyles((theme: MeTokensTheme) => ({
//   info: {
//     cursor: 'pointer',
//   },
// }));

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
