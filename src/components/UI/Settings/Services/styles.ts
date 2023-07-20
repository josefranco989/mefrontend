import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const ServicesWrapper = styled("div")(({}) => ({}));

export const ServicesHeading = styled("div")(({}) => ({}));

export const ServicesDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const Separator = styled("div")(({ theme }) => ({
  border: "none",
  backgroundColor: theme.palette.glass300,
  width: "100%",
  marginTop: "24px",
  height: "1px",
}));

export const InputContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "24px",
  gap: "16px",
}));

export const ButtonWrapper = styled("div")(({}) => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",

  "& button": {
    borderRadius: "40px",
  },
}));

export const ServiceRow = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  flexDirection: "column",
  padding: "24px 0",
  gap: "24px",
  borderBottom: `1px solid ${theme.palette.glass300}`,
}));

export const ServiceInfo = styled("div")(({}) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  width: "100%",
  flexDirection: "column",
  gap: "20px",

  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: "0px",
  },
}));

export const RowLeft = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  maxWidth: "250px",
  gap: "8px",
  marginRight: "12px",
}));

export const LeftName = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
}));

export const LeftRemaining = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
}));

export const RowRight = styled("div")(({}) => ({
  display: "flex",
  gap: "42px",
  justifyContent: "space-between",
  // minWidth: "190px",
  [`@media(max-width: ${Breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const RightCost = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "8px",
}));

export const CostMetoken = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
  display: "flex",
  alignItems: "flex-end",
}));

export const CostUsd = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  display: "flex",
  justifyContent: "flex-end",
  minWidth: 100,
}));

export const RightMore = styled("button")(({ theme }) => ({
  background: "none",
  padding: "0",
  // margin: "1em 0 0 0",
  border: "none",
  cursor: "pointer",
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  minWidth: "54px",
}));

export const Caret = styled("img")(({}) => ({
  margin: "4px 0 0 10px",
  transition: ".3s transform",
}));

export const RowDetails = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  marginTop: "1em",
  gap: "30px",
}));

export const RowDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass600,
}));
