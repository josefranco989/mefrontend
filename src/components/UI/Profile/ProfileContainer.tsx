import { styled } from "@mui/material/styles";
import { Breakpoints } from "styles/theme/breakpoints";
import ProfileAvatar from "./Avatar";
import { Typography, TypographyProps, useMediaQuery } from "@mui/material";
import ProfileBio from "./ProfileBio";
import { breakpoints } from "styles/theme";
import ProfileActions from "./ProfileActions";
import { getShortenedAddress } from "utils/utils";
// Types
import { SelfIdProfile } from "utils/selfId";
import { CeramicProfile } from "contexts/Ceramic/types";
import { MeToken } from "web3/types";
//
import { parseIpfsImage } from "utilities/helpers";
import { PROFILE_BANNERS } from "utilities/constants/banners";
import { ADDRESS_ZERO } from "web3/constants";

interface ProfileHeaderProps {
  profile?: SelfIdProfile | CeramicProfile | undefined | null;
  // refresh: () => void;
  // socialLinks: Record<'github' | 'twitter', string | null>;
  // showHolders: () => void;
  // showHoldings: () => void;
  token: MeToken | null;
  id: string;
  // threshold?: string;
  // updateMeTokenState: () => Promise<void>;
}

const ProfileBanner = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.glass900,
  backgroundPosition: "center",
  backgroundSize: "cover",
  borderRadius: "0px",
  height: "222px",
  width: "100%",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    borderRadius: "8px",
    height: "160px",
  },
}));

const AvatarContainer = styled("div")(({ theme }) => ({
  position: "absolute",
  left: "50%",
  bottom: 0,
  transform: "translate(-50%, 50%)",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    left: "50px",
    transform: "translate(0, 50%)",
  },
}));

const ProfileInfoContainer = styled("div")(({ theme }) => ({
  marginTop: "80px",
  paddingLeft: "32px",
  paddingRight: "32px",
  textAlign: "center",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    paddingRight: "0px",
    textAlign: "left",
  },
}));

const ProfileNameAndTokenContainer = styled("div")(({ theme }) => ({
  marginTop: "10px",
}));

const ProfileActionsAndSocialsContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  marginTop: "32px",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    gap: "0px",
    justifyContent: "space-between",
  },
}));

const TokenSymbol = styled(Typography)<TypographyProps>(({ theme }) => ({
  cursor: "pointer",
  marginTop: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  "& > svg > path": {
    stroke: theme.palette.glass600,
  },
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    marginTop: "16px",
    justifyContent: "flex-start",
  },
}));

const ProfileContainer = ({ profile, token, id }: ProfileHeaderProps) => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  console.log(sm);

  console.log("FROM PROFILE CONTAINER: ", token);
  console.log("FROM PROFILE CONTAINER: ", profile);

  return (
    <>
      <div>
        <div>
          <div style={{ position: "relative" }}>
            <ProfileBanner
              style={{
                backgroundImage: profile?.background?.original?.src
                  ? `url(${parseIpfsImage(profile?.background?.original?.src)})`
                  : `url(${PROFILE_BANNERS.bannerOne})`,
              }}
            />

            <AvatarContainer>
              <ProfileAvatar address={id || ADDRESS_ZERO} image={profile?.image?.original?.src} />
            </AvatarContainer>
          </div>

          <ProfileInfoContainer>
            <ProfileNameAndTokenContainer>
              <Typography variant="text2" color="glass800">
                {/* {"CBobRobison"} */}
                {/* {profile?.name} */}
                {profile?.name || getShortenedAddress(id, 4)}
              </Typography>
              <TokenSymbol variant="base" color="glass600">
                ${token?.symbol}
              </TokenSymbol>
            </ProfileNameAndTokenContainer>
            {sm && <ProfileBio bio={profile?.description} />}
            <ProfileActionsAndSocialsContainer>
              <ProfileActions />
            </ProfileActionsAndSocialsContainer>
          </ProfileInfoContainer>
        </div>
      </div>
    </>
  );
};

export default ProfileContainer;
