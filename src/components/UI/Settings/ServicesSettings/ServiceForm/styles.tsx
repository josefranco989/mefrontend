import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const InputContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "24px",
  gap: "16px",
}));

export const ButtonWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",

  "& button": {
    borderRadius: "40px",
  },
}));
