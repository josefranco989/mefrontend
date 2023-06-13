import { Typography, TypographyProps } from "@mui/material";
import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const ServicesWrapper = styled("div")(({ theme }) => ({
  width: "100%",
  padding: "0px 16px 40px 16px",
  marginBottom: "40px",
  paddingBottom: "40px",
  borderBottom: `1px solid ${theme.palette.glass300}`,
  [`@media(min-width: ${breakpoints.sm}px)`]: {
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
