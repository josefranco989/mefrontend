import { styled } from "@mui/material/styles";
import { Box, BoxProps, Card, CardProps, Typography, TypographyProps } from "@mui/material";
import { breakpoints } from "styles/theme";

export const DiscoverBox = styled(Box)<BoxProps>(({ theme }) => ({}));

export const DiscoverBoxHeader = styled("div")(({ theme }) => ({
  paddingInline: "0px",
  marginTop: "52px",
  width: "70%",
  marginBottom: "50px",
}));

export const DiscoverCards = styled(Card)<CardProps>(({ theme }) => ({
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  cursor: "pointer",
  height: "384px",
  maxWidth: "500px",
  transition: ".3s box-shadow, width",
  "&:hover": {
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  },
}));

export const DiscoverCardsBox = styled(Box)<BoxProps>(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(275px, 1fr))",
  gridGap: "1rem",
  [`@media(max-width: 1550px)`]: {
    flexDirection: "row",
    gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))",
  },
}));

export const DiscoverCardContent = styled("div")(({ theme }) => ({
  paddingInline: "16px",
  marginBlock: "56px 16px",
}));

export const DiscoverCardContentTop = styled("div")(({ theme }) => ({
  alignItems: "flex-start",
  display: "flex",
  justifyContent: "space-between",
}));
