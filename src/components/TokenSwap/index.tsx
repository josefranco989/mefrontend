import { styled } from "@mui/material";
// import TokenInput from "components/Input/TokenInput";
import switchIcon from "images/switch.svg";
import Image from "next/image";
// No SSR
import dynamic from "next/dynamic";

// Dinamic Components (with no SSR)
const TokenInput = dynamic(() => import("../../components/Input/TokenInput"), {
  ssr: false,
});

const TokenSwapContainer = styled("div")(({ theme }) => ({
  background: theme.palette.glass100,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "8px",
  padding: "32px 16px",
}));

const InputSection = styled("div")(({ theme }) => ({
  position: "relative",
}));

const SwitchContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  height: "40px",
  justifyContent: "center",
  left: "50%",
  position: "absolute",
  top: "50%",
  transform: "translate(-50%, -50%)",
  width: "40px",
}));

const Switch = styled(Image)(({ theme }) => ({
  height: "20px",
  width: "20px",
  userSelect: "none",
}));

const TokenSwap = () => {
  return (
    <TokenSwapContainer>
      <InputSection>
        <SwitchContainer>
          <Switch src={switchIcon} alt="Switch Button" />
        </SwitchContainer>

        <TokenInput
          address={"string"}
          balance={"200"}
          disabled={false}
          isCollateral={false}
          onChange={() => console.log("Holas...")}
          onMax={() => console.log("Holas...")}
          tokenImage={""}
          style={{ borderBottom: "none", borderRadius: "12px 12px 0px 0px" }}
          symbol={"DAI"}
          value={"200"}
        />

        <TokenInput
          address={"string"}
          balance={"200"}
          disabled={false}
          isCollateral={false}
          onChange={() => console.log("Holas...")}
          onMax={() => console.log("Holas...")}
          tokenImage={""}
          style={{ borderRadius: "0px 0px 12px 12px" }}
          symbol={"DAI"}
          value={"0"}
        />
      </InputSection>
    </TokenSwapContainer>
  );
};

export default TokenSwap;
