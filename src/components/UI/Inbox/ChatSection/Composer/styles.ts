import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Container = styled("div")(({ theme }) => ({
  justifySelf: "flex-end",
  margin: "0 20px 20px 20px",
  alignItems: "center",
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "80px",
  boxShadow:
    "0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 2px rgba(0, 0, 0, 0.06), 0px 0px 1px rgba(0, 0, 0, 0.04)",
  display: "flex",
  padding: "12px 6px 12px 0px",
  zIndex: 12,
}));

export const Options = styled("div")(() => ({
  alignItems: "center",
  display: "flex",
  gap: "18px",
}));

export const Option = styled("img")(() => ({
  cursor: "pointer",
  height: "16px",
  width: "16px",
}));

export const TextArea = styled("textarea")(({ theme }) => ({
  ...theme.typography.ui_base,
  border: "none",
  borderRadius: "80px",
  color: theme.palette.glass800,
  marginRight: "4px",
  outline: "none",
  paddingLeft: "32px",
  resize: "none",
  width: "100%",
  "&::placeholder": {
    color: theme.palette.glass400,
  },
}));

export const EmojiPickerWrapper = styled("div")(() => ({
  position: "absolute",
  left: "-350px",
  top: "-350px",
  width: "250px",
  height: "350px",
  zIndex: "1",
}));
