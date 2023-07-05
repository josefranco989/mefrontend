import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const ChartSection = styled("div")(() => ({
  paddingInline: "16px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    marginLeft: "32px",
    paddingInline: "0px",
  },
}));

export const ChartSelectInterface = styled("div")(() => ({
  display: "flex",
  gap: "16px",
  marginBottom: "32px",
}));

export const ChartSelectPill = styled("button")(({ theme }) => ({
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
