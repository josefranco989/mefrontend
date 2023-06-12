import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const XmtpInboxContainer = styled("div")(({ theme }) => ({
  width: "100%",
  height: "calc(100vh - 160px)",
  display: "grid",
  alignItems: "start",
  gridTemplateColumns: "1fr",
  position: "relative",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    gridTemplateColumns: "1fr 2fr",
    height: "auto",
  },
}));

export const ConversationListSection = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "calc(100vh - 80px - 80px)",
  width: "100vw",
  padding: "10px",
  [`@media(min-width: calc(${Breakpoints.sm}px))`]: {
    width: "100%",
  },
}));

export const ConversationTitle = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text2,
  padding: "20px 0px",
}));

export const Interface = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text2,
  padding: "20px 0px",
}));

export const InterfaceTop = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: `1px solid #DDD`,
  padding: "12px 0",
}));

export const Search = styled("div")(({ theme }) => ({
  display: "flex",
}));

export const Filters = styled("div")(({ theme }) => ({
  display: "flex",
  padding: "12px 0",
  justifyContent: "flex-start",
  alignItems: "center",
  borderBottom: `1px solid #DDD`,
  gridGap: "12px",
}));

interface TextButtonprops {
  active: boolean;
}

export const TextButton = styled("button", {
  shouldForwardProp: prop => prop !== "active",
})<TextButtonprops>(({ theme, active }) => ({
  fontWeight: active ? "700" : "500",
  fontSize: "16px",
  lineHeight: "20px",
  color: active ? theme.palette.black : theme.palette.gray5,
  backgroundColor: "transparent",
  border: "none",
  cursor: "pointer",
  "&:hover": {
    color: active ? theme.palette.black : theme.palette.gray2,
  },
}));

export const ChatSectionOuter = styled("div")(({ theme }) => ({
  width: "100%",
  height: "calc(100vh - 80px - 80px)",
  paddingBottom: "20px",
}));

// Original >>

export const ConversationContainer = styled("div")(({ theme }) => ({
  flexShrink: 0,
  marginRight: "32px",
  width: "100%",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    flexShrink: 0,
    width: "437px",
  },
}));

export const ConversationHeader = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text2,
  color: theme.palette.glass800,
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    marginTop: "24px",
  },
}));

export const Flex = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginTop: "8px",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    marginTop: "32px",
  },
}));

export const SearchBar = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  gap: "8px",
  marginBottom: "16px",
}));

export const Input = styled("input")(({ theme }) => ({
  ...theme.typography.p_base,
  background: "transparent",
  border: "none",
  color: theme.palette.glass900,
  width: "100%",
  outline: "none",
  "&::placeholder": {
    color: theme.palette.glass400,
  },
}));

export const NoStory = styled("div")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass600,
  marginTop: "32px",
}));
