import { styled } from "@mui/material";

const TokenSwapContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  padding: "32px 16px",
}));

const TokenSwap = () => {
  return <TokenSwapContainer>AA</TokenSwapContainer>;
};

export default TokenSwap;
