import { formatAddress } from "utilities/helpers";
import { ProfileItems, SocialContainer, SocialIcon, SocialText } from "./styles";
import Button from "components/Button";
import { useWallet } from "hooks/useWallet";
import Link from "next/link";
import { GitHub, Twitter } from "@mui/icons-material";
import { useMediaQuery } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

type ProfileSocialDetailsProps = {
  ensName: string | null;
  id: string;
  metoken: any;
  github: string;
  twitter: string;
  // socialLinks: Record<'github' | 'twitter', string | null>;
};

const ProfileSocialDetails = ({
  ensName,
  id,
  github,
  twitter,
  metoken,
}: ProfileSocialDetailsProps) => {
  const { address } = useWallet();
  const isOwner = metoken?.ownerAddress?.toLowerCase() === address?.toLowerCase();

  const sm = !useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);

  return (
    <>
      {sm && isOwner && (
        <Link href="/settings">
          <Button rounded>Edit profile</Button>
        </Link>
      )}
      <ProfileItems>
        {!sm && isOwner && (
          <Link href="/settings">
            <Button rounded>Edit profile</Button>
          </Link>
        )}
        <SocialContainer
          href={`https://etherscan.io/address/${id}`}
          target={"_blank"}
          rel="noreferrer"
        >
          <SocialIcon src="/images/profile/ethereum.svg" />
          <SocialText>{id.includes(".eth") ? id : formatAddress(id, ensName)}</SocialText>
        </SocialContainer>
        {github !== "" && (
          <SocialContainer href={`https://github.com/${github}`} target={"_blank"} rel="noreferrer">
            <GitHub sx={{ color: "#000" }} />
            <SocialText>{github}</SocialText>
          </SocialContainer>
        )}
        {twitter !== "" && (
          <SocialContainer
            href={`https://twitter.com/${twitter}`}
            target={"_blank"}
            rel="noreferrer"
          >
            <Twitter sx={{ color: "#000" }} />
            <SocialText>{twitter}</SocialText>
          </SocialContainer>
        )}
      </ProfileItems>
    </>
  );
};

export default ProfileSocialDetails;
