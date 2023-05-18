import { styled } from "@mui/material";

export const Container = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
}));

export const LabelContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
}));

export const LabelInnerContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  gap: "8px",
}));

export const Label = styled("label")(({ theme }) => ({
  ...theme.typography.ui_text6,
  alignItems: "center",
  color: theme.palette.glass800,
  display: "flex",
  gap: "8px",
}));

export const InputWrapper = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  display: "flex",
  gap: "8px",
  padding: "6px 8px",
  width: "100%",
}));

export const Input = styled("input")(({ theme }) => ({
  ...theme.typography.ui_base,
  background: "transparent",
  border: "none",
  outline: "none",
  color: theme.palette.glass800,
  paddingLeft: 0,
  width: "100%",
  "&::placeholder": {
    color: theme.palette.glass400,
  },
}));

export const TextArea = styled("textarea")(({ theme }) => ({
  ...theme.typography.ui_base,
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  color: theme.palette.glass800,
  padding: "16px",
  width: "100%",
  minHeight: "90px",
  "&::placeholder": {
    color: theme.palette.glass400,
    lineHeight: "1.25",
  },
  "&:focus": {
    outline: "none",
  },
}));

export const ExtraInfoText = styled("p")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  marginTop: "8px",
}));

export const PrependLabel = styled("p")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass900,
  marginRight: "-8px",
}));

export const SymbolText = styled("p")(({ theme }) => ({
  ...theme.typography.ui_base,
  color: theme.palette.glass500,
  marginTop: "12px",
}));

export const ErrorText = styled("p")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.red400,
}));

export const SymbolContainer = styled("p")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass600,
  alignItems: "center",
  background: theme.palette.glass0,
  border: `${theme.palette.glass300} solid 1px`,
  borderRadius: "100px",
  display: "flex",
  gap: "6px",
  padding: "10px",
}));
