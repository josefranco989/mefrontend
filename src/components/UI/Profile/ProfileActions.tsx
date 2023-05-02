import React, { useEffect, useState } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";
import { RiUserFollowLine, RiUserUnfollowLine } from "react-icons/ri";
import { useMediaQuery } from "@mui/material";
import Image from "next/image";
import dollarSign from "images/dollarSign.svg";
import mail from "images/mail.svg";

const ActionsContainer = styled("div")(({ theme }) => ({
  display: "flex",
  gap: "40px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    gap: "35px",
  },
}));

const MeTokenActionButton = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "15px",
  border: "1px solid transparent",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "background-color 0.3s ease",
  "&:hover": {
    backgroundColor: theme.palette.glass100,
  },
}));

const ProfileActions = () => {
  const ownProfile = false;
  const showFollowButton = true;
  const isFollowing = true;
  const hasToken = true;

  const [isMounted, setIsMounted] = useState(false); // Need this for the react-tooltip on Next

  useEffect(() => {
    console.log("Mounted Check for Tooltip..");
    setIsMounted(true);
  }, []);

  const sm = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <>
      {isMounted && <ReactTooltip id="profile-action-item" place={"top"} />}
      {!ownProfile ? (
        <ActionsContainer>
          {showFollowButton &&
            (isFollowing ? (
              <MeTokenActionButton
                data-tooltip-id="profile-action-item"
                data-tooltip-content="Unfollow"
              >
                <RiUserUnfollowLine />
                {sm && <div>Unfollow</div>}
              </MeTokenActionButton>
            ) : (
              <MeTokenActionButton
                data-tooltip-id="profile-action-item"
                data-tooltip-content="Follow"
              >
                <RiUserFollowLine />
                {sm && <div>Follow</div>}
              </MeTokenActionButton>
            ))}
          {hasToken && (
            <MeTokenActionButton
              style={{ marginLeft: "auto" }}
              data-tooltip-id="profile-action-item"
              data-tooltip-content="Send"
            >
              <Image src={dollarSign} alt="Dollar" />
              {sm && <div>Send</div>}
            </MeTokenActionButton>
          )}
          <MeTokenActionButton data-tooltip-id="profile-action-item" data-tooltip-content="Message">
            <Image src={mail} alt="Message" />
            {sm && <div>Message</div>}
          </MeTokenActionButton>
        </ActionsContainer>
      ) : (
        <></>
      )}
    </>
  );
};

export default ProfileActions;
