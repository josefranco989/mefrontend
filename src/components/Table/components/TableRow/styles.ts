import { Typography, TypographyProps, styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

export const Actions = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "4px",
}));

export const Action = styled("img")(() => ({
  cursor: "pointer",
  transition: ".3s opacity",
}));

export const Categories = styled("div")(() => ({
  display: "flex",
  gap: "4px",
}));

export const Category = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "100px",
  color: theme.palette.glass600,
  padding: "10px 12px",
}));

export const ImageColumn = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
}));

export const TagsMoreSpan = styled("span")(({ theme }) => ({
  color: theme.palette.glass600,
  alignSelf: "center",
}));

interface TableRowProps {
  cta: boolean;
}

export const TableRow = styled("tr", {
  shouldForwardProp: prop => prop !== "cta",
})<TableRowProps>(({ theme, cta }) => ({
  borderBottom: `1px solid ${theme.palette.glass300}`,
  cursor: cta ? "pointer" : "initial",
  transition: ".3s background",
  "& td": {
    paddingBlock: "16px",
  },
  "& td:first-of-type": {
    paddingLeft: "16px",
    [`@media(min-width: ${Breakpoints.sm}px)`]: {
      paddingLeft: "0px",
    },
  },
  "& td:last-of-type": {
    paddingRight: "16px",
    [`@media(min-width: ${Breakpoints.sm}px)`]: {
      paddingLeft: "0px",
    },
  },
  "&:hover": {
    background: theme.palette.glass100,
  },
}));

export const RowText = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass900,
}));
