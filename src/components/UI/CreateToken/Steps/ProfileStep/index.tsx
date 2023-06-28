import { Dispatch, SetStateAction, useEffect, useState } from "react";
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
import { ICreateTokenData } from "../../types";
import { validateFormData } from "utilities/helpers/validators";
import { KeyValuePair } from "utilities/types";

interface ProfileStepInput {
  createTokenData: ICreateTokenData;
  // eslint-disable-next-line
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
  // eslint-disable-next-line
  handleSetTokenData: (name: string, value: string) => void;
  setStep: Dispatch<SetStateAction<number>>;
}

const ProfileStep = ({
  createTokenData,
  handleInputChange,
  handleSetTokenData,
  setStep,
}: ProfileStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const { username, email, description } = createTokenData;
  const [avatar, setAvatar] = useState("");
  const [cover, setCover] = useState("");

  const [errors, setErrors] = useState<KeyValuePair<string>>({
    username: "",
    description: "",
    email: "",
  });

  useEffect(() => {
    handleSetTokenData("avatar", avatar);
    // eslint-disable-next-line
  }, [avatar]);

  useEffect(() => {
    handleSetTokenData("cover", cover);
    // eslint-disable-next-line
  }, [cover]);

  const handleNextStep = () => {
    const { status, errors } = validateFormData(createTokenData, [
      "username",
      "email",
      "description",
    ]);
    if (!status) {
      setErrors(errors);
      return;
    }
    setStep(2);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setErrors({});
    handleInputChange(e);
  };

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>{"Profile"}</ProfileHeading>}
      <ProfileDescription>{"Tell us about yourself!"}</ProfileDescription>
      <Separator />
      <InputContainer>
        <PictureInput
          id="avatar"
          label="Avatar"
          name="avatar"
          type="avatar"
          src={avatar}
          setSrc={setAvatar}
        />
        <PictureInput
          id="cover"
          label="Cover"
          name="cover"
          type="cover"
          src={cover}
          setSrc={setCover}
        />
        <CustomInput
          label="Username"
          placeholder="Vitalik Buterin"
          onChange={onInputChange}
          name={"username"}
          value={username}
          error={errors.username}
        />
        <CustomInput
          label="Email"
          placeholder="vitalik@buterin.com"
          onChange={onInputChange}
          name={"email"}
          value={email}
          error={errors.email}
        />
        <CustomInput
          label="Description"
          placeholder="Wiz kid & crypto fanatic"
          onChange={onInputChange}
          textArea
          name={"description"}
          value={description}
          error={errors.description}
        />

        <Separator />
        <ButtonWrapper>
          <Button onClick={() => handleNextStep()}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileStep;
