import { FC, useEffect, useState } from "react";
import { Button } from "components/Button";
import { ButtonWrapper, InputContainer } from "./styles";
import CustomInput from "components/Input/CustomInput";

const ServiceForm = () => {
  const [openForm, setOpenForm] = useState(false);

  if (!openForm) {
    return (
      <InputContainer>
        <ButtonWrapper>
          <Button variant="secondary" onClick={() => setOpenForm(true)}>
            Add +
          </Button>
        </ButtonWrapper>
      </InputContainer>
    );
  }

  return (
    <>
      <InputContainer>
        <CustomInput
          label="Service"
          placeholder="E.g., Retweet your tweet"
          // onChange={setServiceInputs}
          name={"name"}
          value={"serviceInput.name"}
          // error={errors.name}
        />
        <CustomInput
          label="Description"
          textArea
          placeholder="E.g., Send me a DM with a link to your tweet and I’ll retweet it."
          // onChange={setServiceInputs}
          name={"description"}
          value={"serviceInput.description"}
          // error={errors.description}
        />

        <CustomInput
          // optionalText={optionalText}
          // approximatedCurrency={metoken?.symbol}
          label="Minimum amount"
          // onChange={setServiceInputs}
          value={"serviceInput.cost"}
          name={"cost"}
          // rightComponent={() => (
          //     <JsxDropdown
          //         options={options}
          //         selected={tokenOption}
          //         setSelected={setTokenOption}
          //     />
          // )}‰
          type="number"
        />
      </InputContainer>
    </>
  );
};

export default ServiceForm;
