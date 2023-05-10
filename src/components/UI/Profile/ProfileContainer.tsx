import { styled } from "@mui/material/styles";
import { Breakpoints } from "styles/theme/breakpoints";
import ProfileAvatar from "./Avatar";
import { Typography, TypographyProps, useMediaQuery } from "@mui/material";
import ProfileBio from "./ProfileBio";
import { breakpoints } from "styles/theme";
import ProfileActions from "./ProfileActions";
// Types
import { SelfIdProfile } from "utils/selfId";
import { CeramicProfile } from "contexts/Ceramic/types";
import { MeToken } from "web3/types";

interface ProfileHeaderProps {
  profile?: SelfIdProfile | CeramicProfile | undefined | null;
  // refresh: () => void;
  // socialLinks: Record<'github' | 'twitter', string | null>;
  // showHolders: () => void;
  // showHoldings: () => void;
  token: MeToken | null;
  // id: string;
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

const ProfileContainer = ({ profile, token }: ProfileHeaderProps) => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  console.log(sm);

  return (
    <>
      <div>
        <div>
          <div style={{ position: "relative" }}>
            <ProfileBanner
              style={{
                backgroundImage:
                  "url(https://metokens.mypinata.cloud/ipfs/bafybeibl3hfnt3uszbnfp647ac7wj723mjwxhvvtvo6awp6h7iyccnxnay/banner/unnamed.png)",
              }}
            ></ProfileBanner>

            <AvatarContainer>
              <ProfileAvatar
                image={
                  "https://metokens.mypinata.cloud/ipfs/bafybeibl3hfnt3uszbnfp647ac7wj723mjwxhvvtvo6awp6h7iyccnxnay/profile/_LVX6HU9_400x400.png"
                }
              />
            </AvatarContainer>
          </div>

          <ProfileInfoContainer>
            <ProfileNameAndTokenContainer>
              <Typography variant="text2" color="glass800">
                {"CBobRobison"}
              </Typography>
              <TokenSymbol variant="base" color="glass600">
                {"$CBOB"}
              </TokenSymbol>
            </ProfileNameAndTokenContainer>
            {sm && (
              <ProfileBio
                bio={
                  "Founder of meTokens. Former Hoard, Golem Foundation, OMG Network. Speaker & Contributor at ETHGlobal, NFT.NYC, Enterprise Ethereum Alliance, Ethereum Community Fund, DevCon, and more."
                }
              />
            )}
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
