import { Typography, TypographyProps, styled } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export const InsufficientBalance = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "16px",
  gap: "15px",
  position: "absolute",
  width: "90%",
  margin: "2% 0 5% 5%",
  left: "0px",
  top: "0px",
  background: theme.palette.yellow100,
  border: `1px solid ${theme.palette.yellow400}`,
  borderRadius: "8px",
}));

export const HeadingSection = styled("div")(({}) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "18px",
}));

export const Heading = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
}));

export const Description = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
}));

export const ErrorIcon = styled(ErrorOutlineIcon)(({ theme }) => ({
  color: theme.palette.yellow400,
}));
