import { ChangeEvent, useState } from "react";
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
import { toast } from "react-toastify";

const ProfileSettings = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const { orbisProfile, updateProfile } = useAuth();

  const [profileInput, setProfileInput] = useState<IProfileInput>({
    username: orbisProfile?.username || "",
    bio: orbisProfile?.description || "",
    github: orbisProfile?.github || "",
    twitter: orbisProfile?.twitter || "",
  });
  const [avatar, setAvatar] = useState(orbisProfile?.pfp || "");
  const [cover, setCover] = useState(orbisProfile?.cover || "");

  const [updating, setUpdating] = useState(false);

  const setProfileInputs = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileInput({ ...profileInput, [name]: value });
  };

  const cleanGithubInput = (input: string) => {
    if (input.includes("github.com/")) return input.split("github.com/")[1];
    if (input.startsWith("@")) return input.substring(1);
    return input;
  };

  const cleanTwitterInput = (input: string) => {
    if (input.includes("twitter.com/")) return input.split("twitter.com/")[1];
    if (input.startsWith("@")) return input.substring(1);
    return input;
  };

  const handleUpdateProfile = async () => {
    try {
      setUpdating(true);
      await updateProfile({
        ...orbisProfile,
        pfp: avatar,
        cover: cover,
        username: profileInput.username,
        github: cleanGithubInput(profileInput.github),
        twitter: cleanTwitterInput(profileInput.twitter),
        description: profileInput.bio,
      });
      toast.success("Profile updated successfully.");
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Failed to update profile.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Profile</ProfileHeading>}
      <ProfileDescription>
        {"What are some public details you’d like to share with the community?"}
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <PictureInput label="Aavatar" id="avatar" type="avatar" src={avatar} setSrc={setAvatar} />
        <PictureInput label="Banner" id="cover" type="cover" src={cover} setSrc={setCover} />
        <CustomInput
          label="Username"
          placeholder="Vitalik Butin"
          onChange={setProfileInputs}
          name={"username"}
          value={profileInput.username}
        />
        <CustomInput
          label="Bio"
          placeholder="Wiz kid & crypto fanatic"
          onChange={setProfileInputs}
          textArea
          name={"bio"}
          value={profileInput.bio}
        />
        <CustomInput
          label="Github"
          placeholder="v.buterin"
          onChange={setProfileInputs}
          name={"github"}
          value={profileInput.github}
        />
        <CustomInput
          label="Twitter"
          placeholder="v.buterin"
          onChange={setProfileInputs}
          name={"twitter"}
          value={profileInput.twitter}
        />

        <Separator />
        <ButtonWrapper>
          <Button loading={updating} onClick={handleUpdateProfile}>
            Save
          </Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileSettings;
