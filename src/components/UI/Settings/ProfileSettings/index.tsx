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
import { useAuth } from "contexts/Auth";
import { useState } from "react";
import { IProfileInput } from "./types";

const ProfileSettings = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const { orbisProfile } = useAuth();

  const [profileInput, setProfileInput] = useState<IProfileInput>({
    username: orbisProfile?.username || "",
    bio: orbisProfile?.description || "",
    github: "",
    twitter: "",
  });
  const [avatar, setAvatar] = useState(orbisProfile?.pfp || "");
  const [cover, setCover] = useState(orbisProfile?.cover || "");

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Profile</ProfileHeading>}
      <ProfileDescription>
        {"What are some public details you’d like to share with the community?"}
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <PictureInput label="Aavatar" type="avatar" src={avatar} setSrc={setAvatar} />
        <PictureInput label="Banner" type="cover" src={cover} setSrc={setCover} />
        <NewInput
          label="Username"
          placeholder="Vitalik Butin"
          name={"bio"}
          value={profileInput.username}
        />
        <NewInput
          label="Bio"
          placeholder="Wiz kid & crypto fanatic"
          textArea
          name={"bio"}
          value={profileInput.bio}
        />
        <NewInput
          label="Github"
          placeholder="v.buterin"
          name={"github"}
          value={profileInput.github}
        />
        <NewInput
          label="Twitter"
          placeholder="v.buterin"
          name={"twitter"}
          value={profileInput.twitter}
        />

        <Separator />
        <ButtonWrapper>
          <Button>Save</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileSettings;
