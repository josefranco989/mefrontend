import { styled } from "@mui/material";
import Link from "next/link";

export const StyledLink = styled(Link)(({ theme }) => ({
  textDecoration: "none",
  listStyle: "none",
}));

export const StyledNavItemName = styled("p")(({ theme }) => ({
  ...theme.typography.ui_sm,
  color: theme.palette.glass400,
  margin: 0,
  padding: 0,
}));
