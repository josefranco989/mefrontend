import { Typography, TypographyProps, styled } from "@mui/material";

export const HeaderSection = styled("div")(() => ({
  padding: "24px",
  display: "flex",
  alignItems: "flex-start",
  gap: "20px",
}));

export const HeaderInfo = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
}));

export const InfoHeading = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text5,
}));

export const InfoDescription = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_sm,
  color: theme.palette.glass400,
}));

export const CostSection = styled("div")(({ theme }) => ({
  padding: "24px",
  borderTop: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
}));

export const CostLeft = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));

export const LeftTokenName = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text6,
  color: theme.palette.glass900,
}));

export const CostRight = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "4px",
}));

export const RightCost = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_base,
  color: theme.palette.glass900,
}));

export const RightBalance = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
}));

export const ValueSection = styled("div")(({ theme }) => ({
  padding: "24px",
  borderTop: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  justifyContent: "space-between",
}));

export const ValueTag = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass900,
}));

export const Value = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text6,
  color: theme.palette.glass900,
}));

export const MemoSection = styled("div")(({ theme }) => ({
  padding: "24px",
  borderTop: `1px solid ${theme.palette.glass300}`,
}));

export const InterfaceSection = styled("div")(({ theme }) => ({
  padding: "24px",
  borderTop: `1px solid ${theme.palette.glass300}`,
}));

export const LoadingMessageText = styled(Typography)<TypographyProps>(({ theme }) => ({}));

export const Caption = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass600,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "8px",
  width: "100%",
}));

export const NewWindow = styled("img")(({ theme }) => ({
  cursor: "pointer",
  height: "18px",
  margin: "2px 0px 0px 8px",
  userSelect: "none",
  width: "18px",
}));

// export const useStyles = createUseStyles((theme: MeTokensTheme) => ({
//   loadingMessageText: {
//     marginLeft: "12px",
//   },
// }));
