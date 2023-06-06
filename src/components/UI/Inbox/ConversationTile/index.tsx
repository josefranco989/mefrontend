import { IFormattedConversation } from "contexts/Chat/types";
import * as Styled from "./styles";
import { SelfIdProfile } from "utilities/helpers/selfId";
import { getRelativeTime, getShortenedAddress, parseIpfsImage } from "utilities/helpers";
import Avatar from "components/Avatar";
import { Typography, useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { truncateText } from "utilities/helpers/text";

interface ConversationTileProps {
  //FIXME: Content not present on Message
  conversation: IFormattedConversation | any;
  active: boolean;
  handleSelectConversation: (peerAddress: string) => void;
  selfIdProfile: SelfIdProfile;
}

const ConversationTile = ({
  conversation,
  handleSelectConversation,
  active,
  selfIdProfile,
}: ConversationTileProps) => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const { peerAddress, latestMessage } = conversation;
  const name = selfIdProfile?.name || "";
  const image = selfIdProfile?.image?.original?.src || "";

  const handleSelect = () => handleSelectConversation(peerAddress);

  const timestamp = new Date(latestMessage?.sent || "").getTime();
  const relativeTime = getRelativeTime(timestamp);

  return (
    <Styled.TileContainer onClick={handleSelect}>
      <Styled.ContentContainer>
        <Avatar
          address={peerAddress}
          height={sm ? 48 : 36}
          width={sm ? 48 : 36}
          image={parseIpfsImage(image)}
        />
        <Styled.RightSection>
          <Typography variant="ui_text5">
            {name ? name : getShortenedAddress(peerAddress, 4)}
          </Typography>
          {latestMessage && (
            <Typography variant="ui_sm" color="glass600" style={{ paddingTop: "8px" }}>
              {truncateText(latestMessage.content, 28)}
            </Typography>
          )}
        </Styled.RightSection>
      </Styled.ContentContainer>

      <Typography variant="ui_xs" color="glass400" style={{ marginBottom: "4px" }}>
        {relativeTime}
      </Typography>
    </Styled.TileContainer>
  );
};

export default ConversationTile;
