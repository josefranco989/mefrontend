import { styled } from "@mui/material/styles";

interface DiscoverCardBannerProps {
  cardBanner: string;
}

interface DiscoverCardAvatarProps {
  cardAvatar: string;
}

export const DiscoverCardBanner = styled("div")<DiscoverCardBannerProps>(
  ({ theme, cardBanner }) => ({
    background: `${theme.palette.glass300}`,
    backgroundImage: `url(${cardBanner})`,
    backgroundSize: "cover",
    borderRadius: "8px 8px 0px 0px",
    height: "120px",
    position: "relative",
    width: "100%",
  }),
);

export const DiscoverCardAvatar = styled("div")<DiscoverCardAvatarProps>(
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
