import { Dispatch, SetStateAction, useState } from "react";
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
import { ICreateTokenData } from "../../types";

interface SupplyStepInput {
  createTokenData: ICreateTokenData;
  balance: number;
  handleComplete: any;
  // eslint-disable-next-line
  handleSetTokenData: (name: string, value: string) => void;
  // eslint-disable-next-line
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
  setStep: Dispatch<SetStateAction<number>>;
}

const SupplyStep = ({
  createTokenData,
  balance,
  setStep,
  handleSetTokenData,
  handleInputChange,
  handleComplete,
}: SupplyStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [isInvesting, setIsInvesting] = useState(false);
  const { depositAmount, tokenSymbol } = createTokenData;

  const handleCheckInvesting = () => {
    if (isInvesting) {
      setIsInvesting(false);
      handleSetTokenData("depositAmount", "0");
    } else {
      setIsInvesting(true);
    }
  };

  const onMax = () => {
    handleSetTokenData("depositAmount", balance.toString());
  };

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>{"Supply"}</ProfileHeading>}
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

          <Switch checked={isInvesting} color="default" onChange={handleCheckInvesting} />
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
                name={"depositAmount"}
                balance={balance}
                onChange={handleInputChange}
                onMax={onMax}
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
        <Separator />
        <ButtonWrapper>
          <Button style={{ backgroundColor: "white", color: "black" }} onClick={() => setStep(3)}>
            <img src="/images/icons/back.png" alt="back" width={"20"} />
          </Button>
          <Button onClick={handleComplete}>Mint</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default SupplyStep;
