import { ChangeEvent, useMemo, Dispatch, FC, SetStateAction, useState } from "react";
import { useMediaQuery } from "@mui/material";
import {
  ProfileWrapper,
  ProfileDescription,
  ProfileHeading,
  Separator,
  InputContainer,
  ButtonWrapper,
} from "./styles";
import { breakpoints } from "styles/theme";
import CustomInput from "components/Input/CustomInput";
import Button from "components/Button";

interface TokenStepInput {
  tokenName: string;
  tokenSymbol: string;
  handleInputChange: any;
  setStep: Dispatch<SetStateAction<number>>;
}

const TokenStep = ({ tokenName, tokenSymbol, setStep, handleInputChange }: TokenStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [errorTokenName, setErrorTokenName] = useState(false);
  const [errorTokenSymbol, setErrorTokenSymbol] = useState(false);

  const handleNextStep = () => {
    let erroredField = false;
    if (tokenName === "") {
      setErrorTokenName(true);
      erroredField = true;
    } else {
      setErrorTokenName(false);
    }

    if (tokenSymbol === "") {
      setErrorTokenSymbol(true);
      erroredField = true;
    } else {
      setErrorTokenSymbol(false);
    }

    if (!erroredField) {
      setStep(3);
    } else {
      return;
    }
  };
  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Token</ProfileHeading>}
      <ProfileDescription>
        What do you want to call your meToken? Note that you will not be able to change your token
        name after you complete all the steps of creating your meToken.
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <CustomInput
          label="meToken Name"
          placeholder="Joy's meToken"
          onChange={handleInputChange}
          name={"metoken-name"}
          value={tokenName}
          error={errorTokenName ? "Please, enter a valid token name" : ""}
        />

        <CustomInput
          label="meToken Symbol"
          placeholder="$JOY"
          onChange={handleInputChange}
          name={"metoken-symbol"}
          value={tokenSymbol}
          error={errorTokenSymbol ? "Please, enter a valid token symbol" : ""}
        />
        <Separator />
        <ButtonWrapper>
          <Button style={{ backgroundColor: "white", color: "black" }} onClick={() => setStep(1)}>
            <img src="/images/icons/back.png" width={"20"} />
          </Button>

          <Button onClick={() => handleNextStep()}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default TokenStep;
