import { Typography, TypographyProps, styled } from "@mui/material";

export const AdminWrapper = styled("div")(() => ({}));

export const InterfacePill = styled("div")(({ theme }) => ({
  display: "flex",
  width: "90%",
  border: "2px solid #000",
  borderRadius: "12px",
  padding: "6px",
}));

export const PillInput = styled("input")(({ theme }) => ({
  fontWeight: "500",
  fontSize: "18px",
  lineHeight: "28px",
  color: theme.palette.glass800,
  border: "none",
  outline: "none",
  borderRadius: "8px",
  padding: "12px",
  width: "100%",
  transition: "all 0.4s",
}));

export const PillsContainer = styled("div")(({ theme }) => ({
  padding: "10px 0px",
  width: "90%",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
}));

export const Pill = styled("div")(({ theme }) => ({
  display: "flex",
  width: "100%",
  padding: "10px 10px",
  justifyContent: "space-between",
  alignItems: "center",
  transition: "all 0.4s",
  borderRadius: "10px",
  "&:hover": {
    backgroundColor: theme.palette.glass200,
  },
}));

export const PillText = styled(Typography)<TypographyProps>(() => ({
  lineHeight: "22px",
}));

export const SubTitle = styled(Typography)<TypographyProps>(() => ({}));
