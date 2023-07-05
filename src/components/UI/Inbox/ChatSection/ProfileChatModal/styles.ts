import { Typography, TypographyProps, styled } from "@mui/material";

export const Content = styled("div")(({}) => ({
  display: "flex",
  alignItems: "flex-start",
  background: "#FFFFFF",
  flexDirection: "column",
}));

export const HeaderSection = styled("div")(({}) => ({
  width: "100%",
  height: "56px",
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
  ...theme.typography.ui_text3,
}));

export const MessagesSection = styled("div")(({ theme }) => ({
  padding: "0 32px 0 24px",
  background: theme.palette.glass100,
  position: "relative",
}));

export const ComposerSection = styled("div")(({ theme }) => ({
  width: "100%",
  padding: "16px 32px 40px 24px",
  background: theme.palette.glass100,
  borderRadius: "20px",
  "& div": {
    margin: "0",
  },
}));

export const ZeroMessageInfoSection = styled("div")(({}) => ({
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
}));
