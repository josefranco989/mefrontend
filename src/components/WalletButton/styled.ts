import { styled } from "@mui/material/styles";
import { Box, Button, ButtonProps } from "@mui/material";

export const WalletButton = styled(Button)<ButtonProps>(({ theme }) => ({
  background: theme.palette.glass100,
  color: theme.palette.glass400,
  borderColor: theme.palette.glass300,
  height: 48,
  borderRadius: "100px",
  textTransform: "lowercase",
}));

export const ConnectorModalBox = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: 400,
  width: "100%",
  backgroundColor: "#2B2B2B",
  border: "2px solid #000",
  //   boxShadow: 24,
  p: 4,
  borderRadius: "20px",

  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "24px",
}));

export const Avatar = styled("img")({
  height: 32,
  width: 32,
  marginRight: 14,
  borderRadius: "50%",
});

export const Header = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "12px",
});

export const ConnectButton = styled(Button)<ButtonProps>(({ theme }) => ({
  fontSize: "16px",
  height: "64px",
  padding: "0 20px",
  backgroundColor: "#383838",
  borderRadius: "16px",
  color: "#FFF",
  fontWeight: 600,

  display: "flex",
  justifyContent: "space-between",

  textTransform: "none",
}));
