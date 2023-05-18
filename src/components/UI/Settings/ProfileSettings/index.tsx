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
import { ChangeEvent, useMemo, useState } from "react";
import { IProfileInput } from "./types";

const ProfileSettings = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const { orbisProfile, updateProfile } = useAuth();

  const [profileInput, setProfileInput] = useState<IProfileInput>({
    username: orbisProfile?.username || "",
    bio: orbisProfile?.description || "",
    github: "",
    twitter: "",
  });
  const [avatar, setAvatar] = useState(orbisProfile?.pfp || "");
  const [cover, setCover] = useState(orbisProfile?.cover || "");

  const [updating, setUpdating] = useState(false);

  const setProfileInputs = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileInput({ ...profileInput, [name]: value });
  };

  const handleUpdateProfile = async () => {
    console.log("Running");
    // if (!hasChanged) {
    //   // toast.info("Profile updated successfully.");
    //   return;
    // }
    try {
      setUpdating(true);
      // const status = await updateCeramicPorifle({
      //   ...orbisProfile,
      //   pfp: avatar,
      //   cover: cover,
      //   username: profileInput.username,
      //   description: profileInput.bio,
      // });
      // if (status) toast.info("Profile updated successfully.");
      // else toast.warning("Profile update failed.");
      const newOrbisProfile = {
        ...orbisProfile,
        username: profileInput?.bio || "",
        description: orbisProfile?.description || "",
        ens: orbisProfile?.ens || "",
        pfp: orbisProfile?.pfp || "",
        cover: orbisProfile?.cover || "",
      };
      await updateProfile(newOrbisProfile);
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      setUpdating(false);
    }
  };

  const hasChanged = useMemo(
    () =>
      profileInput.username !== (orbisProfile?.username || "") ||
      profileInput.bio !== (orbisProfile?.description || "") ||
      avatar !== (orbisProfile?.pfp || "") ||
      cover !== (orbisProfile?.cover || ""),
    [orbisProfile, profileInput.username, profileInput.bio, avatar, cover],
  );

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
        <CustomInput
          label="Username"
          placeholder="Vitalik Butin"
          onChange={setProfileInputs}
          name={"bio"}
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
          <Button onClick={handleUpdateProfile}>Save</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default ProfileSettings;
