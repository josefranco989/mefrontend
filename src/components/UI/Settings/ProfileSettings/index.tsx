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
import NewInput from "components/Input/NewInput";
import Button from "components/Button";

const ProfileSettings = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Profile</ProfileHeading>}
      <ProfileDescription>
        {"What are some public details you’d like to share with the community?"}
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <PictureInput
          label="Aavatar"
          type="avatar"
          src={"avatar"}
          // setSrc={setAvatar}
        />

        <PictureInput
          label="Banner"
          type="cover"
          src={"avatar"}
          // setSrc={setAvatar}
        />

        <NewInput label="Username" placeholder="Vitalik Butin" value={""} />

        <NewInput label="Bio" placeholder="Wiz kid & crypto fanatic" textArea value={""} />

        <NewInput label="Github" placeholder="v.buterin" value={""} />

        <NewInput label="Twitter" placeholder="@v.buterin" value={""} />

        <Separator />

        <ButtonWrapper>
          <Button>Save</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileSettings;
