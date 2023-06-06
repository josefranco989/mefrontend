import { Typography, useMediaQuery } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";
import * as Styled from "./styles";
import Avatar from "components/Avatar";
import { parseIpfsImage } from "utilities/helpers";
import { useRouter } from "next/router";
import { ProfileLocation } from "Locations";
import Button from "components/Button";

interface ChatHeaderProps {
  peerAddress?: string;
  displayName?: string;
  image?: string;
  metokenSymbol?: string;
  onHideConversation: () => void;
  setFundsModalStatus: React.Dispatch<React.SetStateAction<string>>;
  // handleSendInvite: () => void;
}

const ChatHeader = ({
  peerAddress,
  displayName,
  image,
  metokenSymbol,
  onHideConversation,
  setFundsModalStatus,
}: // handleSendInvite,
ChatHeaderProps) => {
  const sm = useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);
  const router = useRouter();

  return (
    <Styled.Header>
      <Styled.HeaderLeft>
        {!sm && (
          <Styled.Caret
            alt="Mobile Back Caret"
            onClick={onHideConversation}
            src={"/images/inbox/mobileBackCaret.svg"}
          />
        )}
        <Styled.AvatarWrapper
          onClick={() => peerAddress && router.push(ProfileLocation(peerAddress))}
        >
          <Avatar
            address={peerAddress || ""}
            height={40}
            image={parseIpfsImage(image || "")}
            width={40}
          />
        </Styled.AvatarWrapper>
        <Styled.NameAndSymbol>
          <div>
            <Typography variant="ui_text5" color="glass900">
              {displayName ? displayName : peerAddress || ""}
            </Typography>
          </div>

          <div>
            {metokenSymbol ? (
              <Typography variant="ui_xs" color="glass600" style={{ marginTop: "4px" }}>
                ${metokenSymbol}
              </Typography>
            ) : (
              <Typography variant="ui_xs" color="glass600" style={{ marginTop: "4px" }}>
                This user does not have a meToken, yet
              </Typography>
            )}
          </div>
        </Styled.NameAndSymbol>
      </Styled.HeaderLeft>
      <Styled.HeaderRight>
        {metokenSymbol ? (
          <Button>Send ${metokenSymbol}</Button>
        ) : (
          <Button>Invite to meTokens</Button>
        )}
      </Styled.HeaderRight>
    </Styled.Header>
  );
};

export default ChatHeader;
