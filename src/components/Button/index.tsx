import { styled } from "@mui/material";
import { IButton } from "./types";
import { FC } from "react";

export const ButtonContainer = styled("button")(({ theme }) => ({
  fontWeight: "500",
  fontSize: "16px",
  padding: "12px 24px",
  lineHeight: "18px",
  border: `1px solid ${theme.palette.glass900}`,
  borderRadius: "8px",
  textAlign: "center",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "all 0.4s",
  backgroundColor: theme.palette.glass900,
  color: theme.palette.glass0,

  "&.small": {
    fontSize: "12px",
    padding: "8px",
  },

  "&.rounded": {
    borderRadius: "40px",
  },

  "&.primary": {
    background: theme.palette.glass900,
    color: "#fff",

    "&:hover": {
      filter: "brightness(80%)",
    },

    "&.loading": {
      backgroundColor: theme.palette.glass500,
      border: `1px solid ${theme.palette.glass500}`,
      cursor: "progress",
    },
  },

  "&.secondary": {
    background: "#fff",
    color: "#05070B",

    "&:hover": {
      filter: "brightness(95%)",
    },

    "&.loading": {
      backgroundColor: theme.palette.glass300,
      border: `1px solid ${theme.palette.glass300}`,
      cursor: "progress",
    },
  },

  "&:disabled": {
    backgroundColor: theme.palette.glass400,
    border: `1px solid ${theme.palette.glass400}`,
    cursor: "not-allowed",
  },
}));

export const Button: FC<IButton> = props => {
  const {
    iconLeft,
    style,
    iconRight,
    children,
    disabled = false,
    loading = false,
    onClick,
    variant,
    size = "large",
    rounded = false,
  } = props;

  return (
    <ButtonContainer onClick={onClick} disabled={disabled} style={{ ...style }}>
      {children}
    </ButtonContainer>
  );
};

export default Button;
