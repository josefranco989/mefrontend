import { Typography, TypographyProps, styled } from "@mui/material";

export const Caption = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass600,
  alignItems: "center",
  display: "flex",
  fontSize: "16px",
  marginTop: "24px",
  textAlign: "center",
}));

export const CreatingText = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
  marginTop: "48px",
  textAlign: "center",
}));
