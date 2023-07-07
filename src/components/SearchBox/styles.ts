import { TextField, TextFieldProps, Typography, TypographyProps, styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const SearchContainer = styled("div")(({}) => ({
  marginRight: "auto",
  position: "relative",
  width: "50%",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    paddingLeft: "142px",
    width: "50%",
  },
}));

export const SearchTextField = styled(TextField)<TextFieldProps>(() => ({
  marginRight: 32,
  border: "none",
  minWidth: 500,
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "24px",
  zIndex: 999,
}));

export const SearchMenu = styled("div")(({ theme }) => ({
  background: theme.palette.glass0,
  boxShadow: "0px 0px .1px black",
  marginLeft: "-16px",
  overflowX: "auto",
  position: "absolute",
  top: "53.5px",
  width: "100vw",
  zIndex: 100,

  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const SearchResults = styled("div")(({ theme }) => ({
  maxHeight: "250px",
  overflowY: "auto",
  width: "calc(100% * 1.5)",
  "& > div": {
    borderBottom: `1px solid ${theme.palette.glass300}`,
  },
  "& > div:last-of-type": {
    borderBottom: "none",
  },
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    width: "100%",
  },
}));

export const SearchResult = styled("div")(({}) => ({
  alignItems: "center",
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  padding: "16px",
  width: "100%",
}));

export const ResultLeft = styled("div")(({}) => ({
  alignItems: "center",
  display: "flex",
  gap: "8px",
  width: "30%",
}));

export const TvlContainer = styled("div")(({}) => ({
  display: "flex",
  gap: "4px",
  alignItems: "center",
}));

export const SearchKey = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text5,
  color: theme.palette.glass900,
}));

// export const SearchKey = styled(Typography)<TypographyProps>(({ theme }) => ({
//   color: theme.palette.glass900,
// }));

export const StatusText = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  padding: "16px 24px",
}));

// export const StatusText = styled(Typography)<TypographyProps>(({ theme }) => ({
//   color: theme.palette.glass400,
//   padding: "16px 24px",
// }));

export const Symbol = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass600,
  marginTop: "4px",
}));

export const Tvl = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass600,
  marginTop: "4px",
}));

interface TvlChangeProps {
  positive: boolean;
}

export const TvlChange = styled(Typography)<TvlChangeProps>(({ theme, positive }) => ({
  color: positive ? theme.palette.green400 : theme.palette.red400,
  marginTop: "4px",
}));
