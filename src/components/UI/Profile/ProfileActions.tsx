import React, { Dispatch, FC, SetStateAction, useEffect, useMemo, useState } from "react";
import { IconButton, Tooltip, styled } from "@mui/material";
import { breakpoints } from "styles/theme";
import { RiUserFollowLine, RiUserUnfollowLine } from "react-icons/ri";
import { RxEnvelopeClosed } from "react-icons/rx";
import { FiDollarSign } from "react-icons/fi";
import { useMediaQuery } from "@mui/material";
import theme from "styles/theme/theme";
import { IOrbisProfile } from "utilities/types";
import { getMigrationStatus } from "api/users";
import { getOrbisDidByAddress } from "utilities/helpers";
import { useOrbisContext } from "contexts/Orbis";
import { toast } from "react-toastify";
import { useAuth } from "contexts/Auth";
import { useWallet } from "hooks/useWallet";
import { ProfileChatModal } from "../Inbox/ChatSection/ProfileChatModal";
import { WalletsModal } from "components/WalletButton/WalletsModal";
import { ShouldRender } from "components/ShoulRender";
import Button from "components/Button";
import { useRouter } from "next/router";

const ActionsContainer = styled("div")(({}) => ({
  display: "flex",
  gap: "40px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    gap: "35px",
  },
}));

const MeTokenActionButton = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  border: "1px solid transparent",
  borderRadius: "8px",
  cursor: "pointer",
}));

interface PrfileActions {
  profile: IOrbisProfile;
  setFundsModalStatus: Dispatch<SetStateAction<string>>;
}

const ProfileActions: FC<PrfileActions> = ({ profile, setFundsModalStatus }) => {
  const { address: ownerAddress } = profile;
  const [migraed, setMigrated] = useState(false);
  const [openWalletsModal, setOpenWalletsModal] = useState(false);
  const { onFollow, onUnfollow, followings, connect } = useOrbisContext();
  const { signer } = useWallet();
  const { hasMigrated, loading, orbisProfile, isConnected } = useAuth();

  const { address: currentUserAddress } = useWallet();

  const [openXmtpNewMessage, setOpenXmtpNewMessage] = useState(false);

  const router = useRouter();

  useEffect(() => {
    (async () => {
      const migrationStatus = await getMigrationStatus(ownerAddress);
      setMigrated(migrationStatus);
    })();
    // eslint-disable-next-line
  }, []);

  const sm = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const handleOpenNewXmtpMessage = () => {
    if (isConnected) setOpenXmtpNewMessage(true);
    else setOpenWalletsModal(true);
  };

  const handleUnFollow = async () => {
    const did = await getOrbisDidByAddress(ownerAddress);
    if (did && migraed) {
      const unfollowStatus = await onUnfollow(did);
      if (unfollowStatus) toast.info("Un-followed user successfully!");
      else toast.info("Could not un-follow user!");
      return;
    }
  };

  const isFollowing = useMemo(() => {
    const found = followings.find(
      following => following.details.metadata.address.toLowerCase() === ownerAddress?.toLowerCase(),
    );
    return !!found;
    // eslint-disable-next-line
  }, [followings, ownerAddress]);

  const handleFollow = async () => {
    if (!signer) return;
    try {
      if (!hasMigrated) {
        await connect(signer);
      }
      const did = await getOrbisDidByAddress(ownerAddress);
      if (did && migraed) {
        const followStatus = await onFollow(did);
        if (followStatus) toast.info("Followed user successfully!");
        else toast.info("Could not follow user!");
        return;
      }
    } catch (err) {
      // eslint-disable-next-line
      console.log(err);
      toast.info("Could not follow user!");
    }
  };

  const showFollowButton = !loading && !!orbisProfile;

  const ownProfile = currentUserAddress?.toLowerCase() === ownerAddress?.toLowerCase();

  return (
    <ActionsContainer>
      <ShouldRender condition={ownProfile}>
        <Button onClick={() => router.push("/settings?tab=profile")} rounded size="small">
          Edit Profile
        </Button>
      </ShouldRender>
      <ShouldRender condition={!ownProfile}>
        <>
          {showFollowButton &&
            (isFollowing ? (
              <MeTokenActionButton>
                <Tooltip title="Unfollow">
                  <IconButton onClick={handleUnFollow}>
                    <RiUserUnfollowLine fontSize={"medium"} color={theme.palette.glass900} />
                  </IconButton>
                </Tooltip>
                {sm && <div>Unfollow</div>}
              </MeTokenActionButton>
            ) : (
              <MeTokenActionButton>
                <Tooltip title="Follow">
                  <IconButton onClick={handleFollow}>
                    <RiUserFollowLine fontSize={"medium"} color={theme.palette.glass900} />
                  </IconButton>
                </Tooltip>
                {sm && <div>Follow</div>}
              </MeTokenActionButton>
            ))}
          <MeTokenActionButton>
            <Tooltip title="Send">
              <IconButton onClick={() => setFundsModalStatus("Open")}>
                <FiDollarSign fontSize={"medium"} color={theme.palette.glass900} />
              </IconButton>
            </Tooltip>
            {sm && <div>Send</div>}
          </MeTokenActionButton>
          <MeTokenActionButton>
            <Tooltip title="Message">
              <IconButton onClick={() => handleOpenNewXmtpMessage()}>
                <RxEnvelopeClosed fontSize={"medium"} color={theme.palette.glass900} />
              </IconButton>
            </Tooltip>
            {sm && <div>Message</div>}
          </MeTokenActionButton>
        </>
      </ShouldRender>
      {openXmtpNewMessage && profile && (
        <ProfileChatModal
          open={openXmtpNewMessage}
          peerAddress={ownerAddress}
          peerProfile={profile}
          onClose={() => setOpenXmtpNewMessage(false)}
        />
      )}
      <WalletsModal open={openWalletsModal} onClose={() => setOpenWalletsModal(false)} />
    </ActionsContainer>
  );
};

export default ProfileActions;
