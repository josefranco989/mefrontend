import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

export const ProfilePageContainer = styled("div")(({ theme }) => ({
  alignItems: "flex-start",
  display: "flex",
  flexDirection: "column",
  gap: "64px",
  marginBottom: "40px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    marginTop: "40px",
  },
}));

export const ProfilePageContainerLeft = styled("div")(({ theme }) => ({
  width: "100%",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    width: "95%",
  },
  [`@media (min-width: ${breakpoints.lg}px)`]: {
    width: "60%",
  },
}));

export const ProfilePageContainerRight = styled("div")(({ theme }) => ({
  display: "none",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    display: "initial",
    position: "sticky",
    top: "120px",
  },
}));

export const ProfilePageTokenSwapContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column-reverse",
  gap: "40px",
  marginBlock: "40px",
  paddingInline: "16px",
  width: "100%",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "column",
    gap: "24px",
    margin: "0",
    paddingInline: "0px",
    width: "373px",
  },
}));

export const Divider = styled("div")(({ theme }) => ({
  background: theme.palette.glass300,
  height: "1px",
}));

export const ChartSection = styled("div")(({ theme }) => ({
  paddingInline: "16px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    paddingInline: "0px",
  },
}));

export const ProfileItems = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  gap: "32px",
}));

export const SocialContainer = styled("a")(({ theme }) => ({
  ...theme.typography.ui_sm,
  alignItems: "center",
  color: theme.palette.glass900,
  display: "flex",
  gap: "8px",
}));

export const SocialIcon = styled("img")(({ theme }) => ({
  cursor: "pointer",
  // width: '24px',
}));
