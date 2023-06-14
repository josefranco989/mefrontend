import { Typography, TypographyProps, styled } from "@mui/material";
import Image from "next/image";

export const AppsWrapper = styled("div")(({ theme }) => ({}));

export const AppsHeading = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text3,
}));

export const AppsDescription = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  marginTop: "16px",
}));

export const Separator = styled("div")(({ theme }) => ({
  border: "none",
  backgroundColor: theme.palette.glass300,
  width: "100%",
  marginTop: "24px",
  height: "1px",
}));

export const AppsContainer = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
}));

export const AppRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  padding: "24px 0",

  "&:not(first-child)": {
    borderTop: `1px solid ${theme.palette.glass300}`,
  },
}));

export const RowText = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass800,
}));

export const RowContent = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const ContentLeft = styled("div")(() => ({
  display: "flex",
  gap: "16px",
  alignItems: "center",
}));

export const LeftDetail = styled("div")(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
}));

interface InstalledStatusProps extends TypographyProps {
  installed: boolean;
  notInstalled: boolean;
}

export const InstalledStatus = styled(Typography, {
  shouldForwardProp: prop => !["installed", "notInstalled"].includes(prop as string),
})<InstalledStatusProps>(({ theme, installed, notInstalled }) => ({
  color: installed
    ? theme.palette.green400
    : notInstalled
    ? theme.palette.yellow400
    : theme.palette.glass800,
}));

export const ContentRight = styled("div")(({ theme }) => ({
  background: "none",
  padding: "0",
  margin: "0",
  border: "none",
  cursor: "pointer",
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
}));

export const Caret = styled("img")(() => ({
  margin: "4px 0 0 10px",
  transition: ".3s transform",
}));

export const ButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "flex-end",
  marginTop: "24px",

  "& button": {
    borderRadius: "40px",
    padding: "14px 24px",
  },
}));

export const SettingsButton = styled("button")(({ theme }) => ({
  background: "none",
  padding: "0",
  margin: "0",
  border: "none",
  cursor: "pointer",
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  minWidth: "54px",
}));

// export const useStyles = createUseStyles((theme: MeTokensTheme) => ({
// installed__status: {
//   ...theme.typography.ui.text5,
//   fontWeight: 500,
//   color: theme.color.glass800,

//   "&.installed": {
//     color: theme.color.green400,
//   },
//   "&.not-installed": {
//     color: theme.color.yellow400,
//   },
// },
// content__right: {
//   background: "none",
//   padding: "0",
//   margin: "0",
//   border: "none",
//   cursor: "pointer",
//   ...theme.typography.ui.xs,
//   color: theme.color.glass600,
// },
//   caret: {
//     marginLeft: "10px",
//     transition: ".3s transform",
//   },
//   buttonWrapper: {
//     display: "flex",
//     justifyContent: "flex-end",
//     marginTop: "24px",

//     "& button": {
//       borderRadius: "40px",
//       padding: "14px 24px",
//     },
//   },
// }));
