import { KeyboardArrowDown } from "@mui/icons-material";
import { Typography, styled } from "@mui/material";

interface DropdownProps {
  open: boolean;
}

export const Caret = styled(KeyboardArrowDown, {
  shouldForwardProp: prop => prop !== "open",
})<DropdownProps>(({ open }) => ({
  transition: "0.3s transform",
  transform: open ? "rotate(180deg)" : "rotate(0deg)",
}));

export const Dropdown = styled("div", {
  shouldForwardProp: prop => prop !== "open",
})<DropdownProps>(({ theme, open }) => ({
  //   ...theme.typography.ui.base,
  alignItems: "center",
  background: theme.palette.glass100,
  border: `1px solid ${open ? theme.palette.glass400 : theme.palette.glass300}`,
  borderBottom: open ? "none" : `1px solid ${theme.palette.glass300}`,
  borderRadius: open ? "8px 8px 0px 0px" : "8px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  padding: "18px 16px",
  position: "relative",
  width: "min(343px, 100%)",
}));

export const ExpandedContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass400}`,
  borderTop: "none",
  borderRadius: "0px 0px 8px 8px",
  left: "-1px",
  maxHeight: "156px",
  position: "absolute",
  overflow: "auto",
  top: "52px",
  zIndex: 2,
  width: "calc(100% + 2px)",
}));

export const ExpandedRow = styled("div")(({ theme }) => ({
  borderTop: `1px solid ${theme.palette.glass300}`,
  padding: "18px 16px",
}));

export const LabelText = styled(Typography)(({ theme }) => ({
  color: theme.palette.glass800,
}));

export const OptionalText = styled(Typography)(({ theme }) => ({
  color: theme.palette.glass600,
  marginBottom: "9px",
}));

export const SupportingText = styled(Typography)(({ theme }) => ({
  color: theme.palette.glass600,
  marginTop: "8px",
}));

export const TopSection = styled("div")(() => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
}));
