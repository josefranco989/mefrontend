import { styled, Typography, TypographyProps } from "@mui/material";

export const PriorityUsersWrapper = styled("div")(() => ({}));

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

// export const useAdminViewStyles = createUseStyles((theme: MeTokensTheme) => ({
//   container: {
//     display: "grid",
//     width: "100%",
//     gridTemplateColumns: "1fr",
//     justifyContent: "space-between",

//     [`@media (min-width: ${breakpoints.sm}px)`]: {
//       gridTemplateColumns: "1fr 1fr",
//     },
//   },
//   containerTitle: {
//     ...theme.typography.ui.text2,
//   },
//   pillsContainer: {
//     padding: "10px 0px",
//     width: "90%",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "flex-start",
//   },
//   pill: {
//     display: "flex",
//     width: "100%",
//     padding: "10px 10px",
//     justifyContent: "space-between",
//     alignItems: "center",
//     transition: "all 0.4s",
//     borderRadius: "10px",
//     "&:hover": {
//       backgroundColor: theme.color.glass200,
//     },
//   },
//   interfacePill: {
//     display: "flex",
//     width: "90%",
//     border: "2px solid #000",
//     borderRadius: "12px",
//     padding: "6px",
//   },
//   pillText: {
//     ...theme.typography.ui.text5,
//     lineHeight: "22px",
//   },
//   pillInput: {
//     fontWeight: "500",
//     fontSize: "18px",
//     lineHeight: "28px",
//     color: theme.color.glass800,
//     border: "none",
//     outline: "none",
//     borderRadius: "8px",
//     padding: "12px",
//     width: "100%",
//     transition: "all 0.4s",
//   },
//   subTitle: {
//     ...theme.typography.ui.text3,
//   },
//   adminInterface: {},
//   priorityUsersInterface: {},
// }));
