import { Dispatch, FC, SetStateAction, useState } from "react";
import { ButtonWrapper, OuterWrapper, SecSidebarContainer } from "./styles";

interface ISecondarySidebar {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
}

const dropdownOptions = ["Profile", "Services", "Apps", "Notifications"];

const SecondarySidebar: FC<ISecondarySidebar> = ({ step, setStep }) => {
  // eslint-disable-next-line
  const [selected, setSlected] = useState(dropdownOptions[step - 1]);

  // eslint-disable-next-line
  const setSelectedOption = (option: string) => {
    setSlected(option);
    const indexOf = dropdownOptions.indexOf(option);
    setStep(indexOf + 1);
  };

  const setStepWithOption = (step: number) => {
    setStep(step);
    setSlected(dropdownOptions[step - 1]);
  };

  return (
    <OuterWrapper>
      <SecSidebarContainer>
        <ButtonWrapper
          className={step === 1 ? "selected" : ""}
          onClick={() => setStepWithOption(1)}
        >
          {"Profile"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 2 ? "selected" : ""}
          onClick={() => setStepWithOption(2)}
        >
          {"Services"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 3 ? "selected" : ""}
          onClick={() => setStepWithOption(3)}
        >
          {"Apps"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 4 ? "selected" : ""}
          onClick={() => setStepWithOption(4)}
        >
          {"Notifications"}
        </ButtonWrapper>
      </SecSidebarContainer>
    </OuterWrapper>
  );
};

export default SecondarySidebar;
