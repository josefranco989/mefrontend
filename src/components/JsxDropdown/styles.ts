import { styled } from "@mui/material";

export const Caret = styled("img")`
  transition: ".3s transform";
`;

export const Dropdown = styled("div")(({ theme }) => ({
  ...theme.typography.ui_base,
  alignItems: "center",
  background: theme.palette.glass0,
  //   border: `1px solid ${open ? theme.color.glass400 : theme.color.glass300}`,
  //   borderBottom: open ? "none" : `1px solid ${theme.color.glass300}`,
  //   borderRadius: open ? "8px 8px 0px 0px" : "8px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  position: "relative",
  width: "min(343px, 100%)",
}));

export const ExpandedContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass400}`,
  borderTop: "none",
  borderRadius: "0px 0px 8px 8px",
  left: "-1px",
  maxHeight: "156px",
  position: "absolute",
  overflow: "auto",
  top: "40px",
  zIndex: 2,
  width: "calc(100% + 2px)",
}));

export const ExpandedRow = styled("div")(({ theme }) => ({
  borderTop: `1px solid ${theme.palette.glass300}`,
  padding: "8px",
  display: "flex",
  alignItems: "center",
  ...theme.typography.ui_sm,
}));

export const Label = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text6,
  color: theme.palette.glass800,
}));

export const Optional = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  marginBottom: "9px",
}));

export const SupportingText = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  marginTop: "8px",
}));

export const TopSection = styled("div")`
  align-items: "center";
  display: "flex";
  justify-content: "space-between";
  margin-bottom: "";
`;

export const InnerContainer = styled("div")(({ theme }) => ({
  color: theme.palette.glass900,

  "&.placeholder": {
    color: theme.palette.glass500,
  },
}));
