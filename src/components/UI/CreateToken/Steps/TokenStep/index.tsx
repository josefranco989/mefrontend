import { Dispatch, SetStateAction, useState } from "react";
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
import { ICreateTokenData } from "../../types";
import { KeyValuePair } from "utilities/types";
import { validateFormData } from "utilities/helpers/validators";

interface TokenStepInput {
  createTokenData: ICreateTokenData;
  handleInputChange: any;
  setStep: Dispatch<SetStateAction<number>>;
}

const TokenStep = ({ createTokenData, setStep, handleInputChange }: TokenStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [errors, setErrors] = useState<KeyValuePair<string>>({
    username: "",
    description: "",
    email: "",
  });

  const { tokenName, tokenSymbol } = createTokenData;

  const handleNextStep = () => {
    const { status, errors } = validateFormData(createTokenData, ["tokenName", "tokenSymbol"]);
    if (!status) {
      setErrors(errors);
      return;
    }
    setStep(3);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setErrors({});
    handleInputChange(e);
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
          onChange={onInputChange}
          name={"tokenName"}
          value={tokenName}
          error={errors.tokenName}
          // error={errorTokenName ? "Please, enter a valid token name" : ""}
        />

        <CustomInput
          label="meToken Symbol"
          placeholder="$JOY"
          onChange={onInputChange}
          name={"tokenSymbol"}
          value={tokenSymbol}
          error={errors.tokenSymbol}
          // error={errorTokenSymbol ? "Please, enter a valid token symbol" : ""}
        />
        <Separator />
        <ButtonWrapper>
          <Button style={{ backgroundColor: "white", color: "black" }} onClick={() => setStep(1)}>
            <img src="/images/icons/back.png" width={"20"} alt="back" />
          </Button>

          <Button onClick={() => handleNextStep()}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default TokenStep;
