import { formatAddress } from "utilities/helpers";
import { ProfileItems, SocialContainer, SocialIcon } from "./styles";
import Button from "components/Button";
import { useWallet } from "hooks/useWallet";
import Link from "next/link";

type ProfileSocialDetailsProps = {
  ensName: string | null;
  id: string;
  metoken: any;
  // socialLinks: Record<'github' | 'twitter', string | null>;
};

const ProfileSocialDetails = ({ ensName, id, metoken }: ProfileSocialDetailsProps) => {
  const { address } = useWallet();
  const isOwner = metoken?.ownerAddress?.toLowerCase() === address?.toLowerCase();

  return (
    <ProfileItems>
      {isOwner && (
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
        <div>{id.includes(".eth") ? id : formatAddress(id, ensName)}</div>
      </SocialContainer>
    </ProfileItems>
  );
};

export default ProfileSocialDetails;
