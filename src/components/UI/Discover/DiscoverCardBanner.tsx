import { styled } from "@mui/material/styles";
import { parseIpfsImage } from "utilities/helpers";
import bannerFive from "../../../images/banners/bannerFive.png";
import bannerFour from "../../../images/banners/bannerFour.png";
import bannerOne from "../../../images/banners/bannerOne.png";
import bannerThree from "../../../images/banners/bannerThree.png";
import bannerTwo from "../../../images/banners/bannerTwo.png";
import { CSSProperties, ReactNode } from "react";

const BANNERS = [
  "/images/banners/bannerOne.png",
  "/images/banners/bannerTwo.png",
  "/images/banners/bannerThree.png",
  "/images/banners/bannerFour.png",
  "/images/banners/bannerFive.png",
];

interface DiscoverCardBannerProps {
  background?: {
    original?: {
      src: string;
      width?: number;
      height?: number;
      mimeType?: string;
    };
  } | null;
  index: number;
  children: ReactNode;
}

const DiscoverCardBannerContainer = styled("div")(({ theme }) => ({
  background: `${theme.palette.glass300}`,
  backgroundSize: "cover",
  borderRadius: "8px 8px 0px 0px",
  height: "120px",
  position: "relative",
  width: "100%",
}));

const DiscoverCardBanner = ({ background, index, children }: DiscoverCardBannerProps) => {
  return (
    <DiscoverCardBannerContainer
      style={{
        backgroundImage:
          background?.original?.src && background?.original?.src !== ""
            ? `url(${parseIpfsImage(background.original.src)})`
            : `url(${BANNERS[index % 5]})`,
      }}
    >
      {children}
    </DiscoverCardBannerContainer>
  );
};

export default DiscoverCardBanner;
