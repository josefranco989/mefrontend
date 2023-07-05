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
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { formatCurrency, formatNumber, parseCurrencyAsBigNumber } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";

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

const zeroTvlAddress = process.env.NEXT_PUBLIC_ZERO_TVL_TOKEN || ADDRESS_ZERO;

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

  const { calculateMeTokensMinted } = useFoundryContract();

  const [toBeMinted, setToBeMinted] = useState("0");

  const handleCheckInvesting = () => {
    if (isInvesting) {
      setIsInvesting(false);
      handleSetTokenData("depositAmount", "0");
    } else {
      setIsInvesting(true);
    }
  };

  const onMax = async () => {
    handleSetTokenData("depositAmount", balance.toString());
    const res = await calculateMeTokensMinted(
      zeroTvlAddress,
      parseCurrencyAsBigNumber(balance, "TEST"),
    );
    const formattedCurrency = formatCurrency(res.toString(), "TEST");
    setToBeMinted(formattedCurrency !== "0.0" ? formatNumber(formattedCurrency, 4) : "0");
  };

  const handleAmountChange = async (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => {
    handleInputChange(e);
    const res = await calculateMeTokensMinted(
      zeroTvlAddress,
      parseCurrencyAsBigNumber(e.target.value, "TEST"),
    );
    const formattedCurrency = formatCurrency(res.toString(), "TEST");
    setToBeMinted(formattedCurrency !== "0.0" ? formatNumber(formattedCurrency, 4) : "0");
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
                // onChange={handleInputChange}
                onChange={handleAmountChange}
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
                value={toBeMinted}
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
