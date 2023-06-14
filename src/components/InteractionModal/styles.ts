import { Typography, TypographyProps, styled } from "@mui/material";

export const CenterDiv = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px",
}));

export const Caption = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass600,
  display: "flex",
  alignItems: "center",
  textAlign: "center",
  fontSize: "16px",
  marginTop: "24px",
}));

export const CreatingText = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
  marginTop: "48px",
  textAlign: "center",
}));
