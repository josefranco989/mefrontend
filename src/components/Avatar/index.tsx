import { styled } from "@mui/material/styles";
import makeBlockie from "ethereum-blockies-base64";
import { CSSProperties, ReactNode } from "react";
import { parseIpfsImage } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";

interface IAvatar {
  address?: string;
  children?: ReactNode;
  height: number;
  image?: string;
  onChange?: () => void;
  style?: CSSProperties;
  width: number;
}

const AvatarImage = styled("img")(({ theme }) => ({
  borderRadius: "50%",
  cursor: "pointer",
  userSelect: "none",
}));

const AvatarBackground = styled("div")(({ theme }) => ({
  alignItems: "center",
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  userSelect: "none",
}));

export const Avatar = ({ address, children, height, image, onChange, style, width }: IAvatar) => {
  return children ? (
    <AvatarBackground
      style={{
        backgroundImage: `url(${image || makeBlockie(address || ADDRESS_ZERO)})`,
        backgroundPosition: "center",
        backgroundSize: "contain",
        height: `${height}px`,
        width: `${width}px`,
        ...style,
      }}
    >
      {children}
    </AvatarBackground>
  ) : (
    <AvatarImage
      alt="Avatar"
      src={parseIpfsImage(image || "") || makeBlockie(address || ADDRESS_ZERO)}
      style={{
        height: `${height}px`,
        width: `${width}px`,
        ...style,
      }}
    />
  );
};

export default Avatar;
