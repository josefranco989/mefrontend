import { Dispatch, FC, SetStateAction, useState } from "react";
import { useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { ButtonWrapper, OuterWrapper, SecSidebarContainer } from "./styles";

interface ISecondarySidebar {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
}

const dropdownOptions = ["Profile", "Services", "Apps", "Notifications"];

const SecondarySidebar: FC<ISecondarySidebar> = ({ step, setStep }) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);
  const [selected, setSlected] = useState(dropdownOptions[step - 1]);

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
          // onClick={() => setStepWithOption(1)}
        >
          {"Profile"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 2 ? "selected" : ""}
          // onClick={() => setStepWithOption(2)}
        >
          {"Token"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 3 ? "selected" : ""}
          // onClick={() => setStepWithOption(3)}
        >
          {"Price"}
        </ButtonWrapper>
        <ButtonWrapper
          className={step === 4 ? "selected" : ""}
          // onClick={() => setStepWithOption(4)}
        >
          {"Supply"}
        </ButtonWrapper>
      </SecSidebarContainer>
    </OuterWrapper>
  );
};

export default SecondarySidebar;
