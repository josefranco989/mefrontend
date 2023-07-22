import { Typography, TypographyProps } from "@mui/material";
import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const ServicesWrapper = styled("div")(() => ({
  width: "100%",
  padding: "0px 16px 40px 16px",
  marginBottom: "40px",
  paddingBottom: "40px",
  // borderBottom: `1px solid ${theme.palette.glass300}`,
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    marginLeft: "32px",
    padding: "0px 0px 40px 0px",
  },
}));

export const ServiceDescription = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const ServiceHeading = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text5,
}));

export const ServiceRow = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  flexDirection: "column",
  padding: "24px 0",
  gap: "24px",
  width: "100%",

  "&:last-child": {
    paddingBottom: "0px",
  },
}));

export const ServiceInfo = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  width: "100%",
  flexDirection: "column",
  gap: "20px",

  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: "0px",
  },
}));

export const RowLeft = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  maxWidth: "400px",
}));

export const LeftName = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
  display: "flex",
  gap: "10px",
}));

export const LeftRemaining = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_sm,
  color: theme.palette.glass400,
}));

export const RowRight = styled("div")(() => ({
  display: "flex",
  gap: "52px",
  justifyContent: "space-between",

  [`@media(max-width: ${breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const RightCost = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "8px",
}));

export const CostMetoken = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
}));

export const CostUsd = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_sm,
  color: theme.palette.glass400,
}));

export const ServicesSelectInterface = styled("div")(() => ({
  display: "flex",
  gap: "16px",
  marginBottom: "32px",
}));

export const ServicesSelectPill = styled("button")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  padding: "12px 8px",
  gap: "10px",
  border: "none",
  background: theme.palette.glass0,
  borderRadius: "8px",
  cursor: "pointer",
  ...theme.typography.ui_sm,
}));

export const ServicesUtilitiesWrapper = styled("div")(() => ({}));

export const EachServiceContainer = styled("div")(() => ({
  display: "flex",
  // justifyContent: "space-between",
  gap: "16px",
  paddingTop: "8px",
  paddingBottom: "8px",
  marginBottom: "12px",
  borderRadius: "8px",
  transition: "background 0.3s ease",
  // "&:hover": {
  //   backgroundColor: theme.palette.glass100,
  // },
}));

export const ServiceIconColumn = styled("div")(() => ({
  display: "flex",
  width: "4%",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
}));

export const ServiceNameColumn = styled("div")(() => ({
  display: "flex",
  width: "51%",
  flexDirection: "row",
  // justifyContent: "center",
  alignItems: "center",
}));

export const ServicePriceColumn = styled("div")(() => ({
  display: "flex",
  flexDirection: "row",
  width: "35%",
  justifyContent: "flex-end",
  alignItems: "center",
}));

export const ServiceButtonColumn = styled("div")(() => ({
  display: "flex",
  width: "25%",
  flexDirection: "row",
  justifyContent: "end",
  alignItems: "center",
  paddingRight: "8px",
  [`@media(max-width: ${breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const ServiceTitle = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  marginBottom: "6px",
  minWidth: "80px",
}));

export const ServicePrice = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  marginBottom: "6px",
  display: "flex",
  justifyContent: "flex-end",
}));

export const ServiceSubTitle = styled("div")(({ theme }) => ({
  ...theme.typography.p_sm,
  color: theme.palette.glass400,
}));
