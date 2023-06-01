import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const Body = styled("div")`
  display: flex;
  flex-direction: column;
  padding: 0px 24px 32px 24px;
  height: calc(100% - 72px);
`;

export const Divider = styled("div")(({ theme }) => ({
  background: theme.palette.glass200,
  height: "1px",
  marginLeft: "-24px",
  width: "calc(100% + 46px)",
}));

export const FlexDiv = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between",

  "&:not(:last-child)": {
    marginBottom: "16px",
  },
}));

export const Header = styled("div")(() => ({
  display: "flex",
  alignItems: "flex-start",
  padding: "24px",
  "& > img": {
    cursor: "pointer",
    height: "24px",
    userSelect: "none",
    width: "24px",
  },

  [`@media(min-width: ${breakpoints.sm}px)`]: {
    padding: "30px",
  },
}));

export const InfoLink = styled("a")(() => ({
  display: "flex",
  gap: "10px",
}));

export const KeyContainer = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));
