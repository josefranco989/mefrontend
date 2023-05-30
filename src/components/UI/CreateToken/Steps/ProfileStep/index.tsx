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
  handleInputChange: any;
  setStep: Dispatch<SetStateAction<number>>;
}

const ProfileStep = ({ username, email, handleInputChange, setStep }: ProfileStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [profileInput, setProfileInput] = useState<IProfileInput>({
    username: "",
    bio: "",
    github: "",
    twitter: "",
  });
  const [avatar, setAvatar] = useState("");
  const [cover, setCover] = useState("");

  const setProfileInputs = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileInput({ ...profileInput, [name]: value });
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
        />
        <CustomInput
          label="Email"
          placeholder="vitalik@buterin.com"
          onChange={handleInputChange}
          name={"email"}
          value={email}
        />
        <CustomInput
          label="Bio"
          placeholder="Wiz kid & crypto fanatic"
          onChange={setProfileInputs}
          textArea
          name={"bio"}
          value={profileInput.bio}
        />

        <Separator />
        <ButtonWrapper>
          <Button onClick={() => setStep(2)}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileStep;
