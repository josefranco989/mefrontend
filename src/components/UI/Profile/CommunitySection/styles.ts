import { Typography, styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const CommunityWrapper = styled("div")(() => ({
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    marginLeft: "32px",
    paddingInline: "0px",
  },
}));

export const CommunityHeadingWrapper = styled("div")(() => ({
  marginBottom: "32px",
}));

export const CommunityHeading = styled(Typography)(({ theme }) => ({
  color: theme.palette.glass800,
  //   marginBottom: "32px",
  textAlign: "center",
}));

export const TableOptionsSection = styled("div")(() => ({
  // borderTop: `1px solid ${theme.palette.glass300}`,
  padding: "24px 0",
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  gap: "15px",
  marginBottom: "24px",
  paddingInline: "16px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    paddingInline: "0px",
  },
}));

export const TableOptions = styled("div")(() => ({
  display: "flex",
  gap: "24px",
}));

interface TableOptionProps {
  active: boolean;
}

export const TableOption = styled(Typography, {
  shouldForwardProp: prop => prop !== "active",
})<TableOptionProps>(({ theme, active }) => ({
  cursor: "pointer",
  color: active ? theme.palette.glass900 : theme.palette.glass400,
}));

export const CommunityWrapper1 = styled("div")(() => ({}));
