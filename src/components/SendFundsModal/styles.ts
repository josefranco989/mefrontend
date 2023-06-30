import { Typography, TypographyProps, styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const Body = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  padding: "0px 24px 32px 24px",
  height: "calc(100% - 72px)",
}));

export const HeaderSection = styled("div")(({}) => ({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  padding: "16px 38px 16px 24px",
}));

export const HeaderInfo = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
}));

export const InfoHeading = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text5,
}));

export const Divider = styled("div")(({ theme }) => ({
  background: theme.palette.glass200,
  height: "1px",
  marginLeft: "-24px",
  width: "calc(100% + 46px)",
}));

export const FlexDiv = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between",

  "&:not(:last-child)": {
    marginBottom: "16px",
  },
}));

export const Header = styled("div")(() => ({
  display: "flex",
  alignItems: "flex-start",
  padding: "24px",
  "& > img": {
    cursor: "pointer",
    height: "24px",
    userSelect: "none",
    width: "24px",
  },

  [`@media(min-width: ${breakpoints.sm}px)`]: {
    padding: "30px",
  },
}));

export const InfoLink = styled("a")(() => ({
  display: "flex",
  gap: "10px",
}));

export const KeyContainer = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));
