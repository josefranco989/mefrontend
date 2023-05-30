import { ChangeEvent, useMemo, Dispatch, FC, SetStateAction, useState } from "react";
import { Switch, Typography, useMediaQuery } from "@mui/material";
import {
  ProfileWrapper,
  ProfileDescription,
  ProfileHeading,
  Separator,
  InputContainer,
  ButtonWrapper,
  DataLabel,
  TokenSwapContainer,
} from "./styles";
import { breakpoints } from "styles/theme";
import Button from "components/Button";
import TokenInput from "components/Input/TokenInput";

interface SupplyStepInput {
  depositAmount: string;
  tokenSymbol: string;
  setDepositAmount: any;
  handleComplete: any;
  setStep: Dispatch<SetStateAction<number>>;
}

const SupplyStep = ({
  tokenSymbol,
  depositAmount,
  setDepositAmount,
  setStep,
  handleComplete,
}: SupplyStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [isInvesting, setIsInvesting] = useState(false);

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Supply</ProfileHeading>}
      <ProfileDescription>
        {
          "Your meToken starts with an initial supply of 0. Each time someone buys your meToken, they will increase the supply. Do you want to be the first person to buy your own meToken?"
        }
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <DataLabel>
          <div style={{ display: "flex" }}>
            <Typography variant="ui_text6">{"Invest in yourself?"}</Typography>
            <img
              alt="Info"
              style={{ cursor: "pointer", marginLeft: ".5em" }}
              data-tooltip-id="chart-information-tooltip"
              src={"/images/profile/info.svg"}
            />
          </div>

          <Switch
            checked={isInvesting}
            color="default"
            onChange={() => setIsInvesting(!isInvesting)}
          />
        </DataLabel>

        {isInvesting && (
          <>
            <DataLabel>
              <div style={{ display: "flex" }}>
                <Typography variant="ui_text6">{"Amount"}</Typography>
                <img
                  alt="Info"
                  style={{ cursor: "pointer", marginLeft: ".5em" }}
                  data-tooltip-id="chart-information-tooltip"
                  src={"/images/profile/info.svg"}
                />
              </div>
            </DataLabel>

            <TokenSwapContainer>
              <TokenInput
                address={""}
                balance={0}
                onChange={e => {
                  if (!isNaN(Number(e.target.value)) && Number(e.target.value) >= 0)
                    setDepositAmount(e.target.value);
                }}
                onMax={() => console.log("MAX")}
                isCollateral={true}
                symbol={"DAI"}
                tokenImage={"/images/logos/dai.png"}
                style={{ borderBottom: "none", borderRadius: "12px 12px 0px 0px" }}
                value={depositAmount}
                disabled={false}
              />
              <TokenInput
                address={""}
                balance={0}
                // onChange={e => handleSourceInput(e.target.value)}
                // onMax={() => console.log("A")}
                isCollateral={false}
                symbol={tokenSymbol}
                tokenImage={""}
                style={{ borderRadius: "0px 0px 12px 12px" }}
                value={"0"}
                disabled={false}
              />
            </TokenSwapContainer>
          </>
        )}

        {/* <TokenInput
          address={targetToken.address}
          balance={formattedTargetTokenBalance}
          onChange={e => handleTargetInput(e.target.value)}
          isCollateral={isSourceDai}
          symbol={targetToken.symbol}
          tokenImage={targetToken.image}
          style={{ borderRadius: "0px 0px 12px 12px" }}
          value={targetInput}
          disabled={false}
        /> */}

        <Separator />
        <ButtonWrapper>
          <Button style={{ backgroundColor: "white", color: "black" }} onClick={() => setStep(3)}>
            <img src="/images/icons/back.png" width={"20"} />
          </Button>
          <Button onClick={handleComplete}>Mint</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default SupplyStep;
