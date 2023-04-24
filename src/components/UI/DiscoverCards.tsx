import { styled } from "@mui/material/styles";
import { Card, CardProps } from "@mui/material";

export const DiscoverCards = styled(Card)<CardProps>(({ theme }) => ({
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  cursor: "pointer",
  height: "340px",
  minWidth: "360px",
  maxWidth: "500px",
  transition: ".3s box-shadow, width",
  "&:hover": {
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  },
}));
