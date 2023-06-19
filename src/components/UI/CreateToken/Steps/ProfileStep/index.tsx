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
import PictureInput from "components/Input/PictureInput";
import CustomInput from "components/Input/CustomInput";
import Button from "components/Button";
import { useAuth } from "contexts/Auth";
import { IProfileInput } from "./types";

interface ProfileStepInput {
  username: string;
  email: string;
  description: string;
  handleInputChange: any;
  setStep: Dispatch<SetStateAction<number>>;
}

const ProfileStep = ({
  username,
  email,
  description,
  handleInputChange,
  setStep,
}: ProfileStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [avatar, setAvatar] = useState("");
  const [cover, setCover] = useState("");

  const [errorUsername, setErrorUsername] = useState(false);
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorBio, setErrorBio] = useState(false);

  const handleNextStep = () => {
    let erroredField = false;
    if (username === "") {
      setErrorUsername(true);
      erroredField = true;
    } else {
      setErrorUsername(false);
    }

    if (email === "" || !email.includes("@")) {
      setErrorEmail(true);
      erroredField = true;
    } else {
      setErrorEmail(false);
    }

    if (description === "") {
      setErrorBio(true);
      erroredField = true;
    } else {
      setErrorBio(false);
    }

    if (!erroredField) {
      setStep(2);
    } else {
      return;
    }
  };

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Profile</ProfileHeading>}
      <ProfileDescription>{"Tell us about yourself!"}</ProfileDescription>
      <Separator />
      <InputContainer>
        <PictureInput label="Avatar" type="avatar" src={avatar} setSrc={setAvatar} />
        <PictureInput label="Banner" type="cover" src={cover} setSrc={setCover} />
        <CustomInput
          label="Username"
          placeholder="Vitalik Buterin"
          onChange={handleInputChange}
          name={"username"}
          value={username}
          error={errorUsername ? "Username field is mandatory" : ""}
        />
        <CustomInput
          label="Email"
          placeholder="vitalik@buterin.com"
          onChange={handleInputChange}
          name={"email"}
          value={email}
          error={errorEmail ? "Please, enter a valid email" : ""}
        />
        <CustomInput
          label="Description"
          placeholder="Wiz kid & crypto fanatic"
          onChange={handleInputChange}
          textArea
          name={"description"}
          value={description}
          error={errorBio ? "Description field is mandatory" : ""}
        />

        <Separator />
        <ButtonWrapper>
          {/* <Button onClick={() => setStep(2)}>Next</Button> */}

          <Button onClick={() => handleNextStep()}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileStep;
