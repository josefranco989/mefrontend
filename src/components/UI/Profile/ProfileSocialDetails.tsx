import { formatAddress } from "utilities/helpers";
import { ProfileItems, SocialContainer, SocialIcon } from "./styles";

type ProfileSocialDetailsProps = {
  ensName: string | null;
  id: string;
  // socialLinks: Record<'github' | 'twitter', string | null>;
};

const ProfileSocialDetails = ({ ensName, id }: ProfileSocialDetailsProps) => {
  return (
    <ProfileItems>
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
