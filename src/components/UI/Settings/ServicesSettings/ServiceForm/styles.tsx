import { styled } from "@mui/material";

export const InputContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "24px",
  gap: "16px",
}));

export const ButtonWrapper = styled("div")(({}) => ({
  display: "flex",
  justifyContent: "flex-end",

  "& button": {
    borderRadius: "40px",
  },
}));
