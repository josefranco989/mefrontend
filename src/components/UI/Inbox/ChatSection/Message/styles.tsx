import { styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Container = styled("div")(({ theme }) => ({
  "&:last-child": {
    marginBottom: "16px",
  },
}));

export const Wrapper = styled("div")(({ theme }) => ({
  ...theme.typography.p_sm,
  alignItems: "center",
  borderRadius: "16px",
  display: "flex",
  gap: "8px",
  marginTop: "4px",
  maxWidth: "339px",
  padding: "8px 12px",
  width: "fit-content",
}));

export const Timestamp = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  alignSelf: "flex-end",
  color: theme.palette.glass400,
  marginBottom: "4px",
}));

export const Received = styled("div")(({ theme }) => ({
  alignSelf: "flex-end",
  marginLeft: "4px",
}));
