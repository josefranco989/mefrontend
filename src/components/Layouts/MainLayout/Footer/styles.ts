import { Typography, TypographyProps, styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Wrapper = styled("div")(({ theme }) => ({
  boxSizing: "border-box",
  background: theme.palette.glass900,
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  gap: "32px",
  height: "auto",
  position: "absolute",
  bottom: 0,
  padding: "16px 24px",
  width: "100%",
  zIndex: 999,
  [`@media(min-width: calc(${Breakpoints.sm}px - 125px))`]: {
    alignItems: "center",
    flexDirection: "row",
    gap: "0px",
    padding: "0px 32px",
    height: "60px",
    justifyContent: "space-between",
  },
}));

export const Links = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "16px",

  [`@media(min-width: calc(${Breakpoints.sm}px - 125px))`]: {
    flexDirection: "row",
  },
}));

export const Copyright = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass400,
}));

export const Link = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass0,
}));
