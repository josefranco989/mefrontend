import { styled } from "@mui/material/styles";

interface DiscoverCardAvatarProps {
  cardAvatar?: string;
}

const DiscoverCardAvatarContainer = styled("div")<DiscoverCardAvatarProps>(
  ({ theme, cardAvatar }) => ({
    alignItems: "center",
    backgroundImage: `url(${cardAvatar})`,
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    userSelect: "none",
    backgroundPosition: "center",
    backgroundSize: "contain",
    height: "78px",
    width: "78px",
    //...
    border: "2px solid white",
    left: "24px",
    marginInline: "auto",
    position: "absolute",
    top: "80px",
  }),
);

const DiscoverCardAvatar = () => {
  return <DiscoverCardAvatarContainer></DiscoverCardAvatarContainer>;
};

export default DiscoverCardAvatar;
