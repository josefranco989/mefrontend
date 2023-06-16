import { Typography, TypographyProps, styled } from "@mui/material";

export const NotificationsWrapper = styled("div")(({ theme }) => ({}));

export const NotificationsHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
}));

export const NotificationsDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const Separator = styled("div")(({ theme }) => ({
  border: "none",
  backgroundColor: theme.palette.glass300,
  width: "100%",
  margin: "24px 0px",
  height: "1px",
}));

export const CheckboxContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  marginBlock: "32px 40px",
}));

export const CheckboxSection = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  gap: "10px",
}));

export const Content = styled("div")(({ theme }) => ({
  width: "min(586px, 100%)",
}));

export const EmailHeading = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
}));

export const Heading = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
  marginTop: "40px",
}));

export const DropdownContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  margin: "32px 0",
}));

export const DropdownLabel = styled(Typography)<TypographyProps>(({ theme }) => ({
  marginRight: "13px",
}));

export const ButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "flex-end",

  "& button": {
    borderRadius: "40px",
    padding: "14px 24px",
  },
}));
