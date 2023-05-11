import { styled } from "@mui/material";
import makeBlockie from "ethereum-blockies-base64";
import { parseIpfsImage } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";

interface ProfileAvatarProps {
  cardAvatar?: string;
}

interface IAvatar {
  address?: string;
  // children?: ReactNode;
  // height: number;
  image?: string;
  // onChange?: () => void;
  // style?: CSSProperties;
  // width: number;
}

const ProfileAvatarContainer = styled("div")<ProfileAvatarProps>(({ theme, cardAvatar }) => ({
  backgroundImage: `url(${cardAvatar})`,
  alignItems: "center",
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  userSelect: "none",
  backgroundPosition: "center",
  backgroundSize: "contain",
  height: `120px`,
  width: `120px`,
  border: `2px solid ${theme.palette.glass0}`,
}));

const ProfileAvatar = ({ image, address }: IAvatar) => {
  return (
    <ProfileAvatarContainer
      cardAvatar={image ? parseIpfsImage(image) : makeBlockie(address || ADDRESS_ZERO)}
    />
  );
};

export default ProfileAvatar;
