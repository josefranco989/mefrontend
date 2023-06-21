import { IFormattedConversation } from "contexts/Chat/types";
import ConversationTile from "../ConversationTile";
import { IOrbisProfile, KeyValuePair } from "utilities/types";
import * as Styled from "./styles";

interface ConversationListProps {
  userConversations: IFormattedConversation[];
  selectedConversation?: IFormattedConversation;
  // eslint-disable-next-line
  handleSelectConversation: (peerAddress: string) => void;
  orbisProfileMap: KeyValuePair<IOrbisProfile>;
}

const ConversationList = ({
  userConversations,
  selectedConversation,
  handleSelectConversation,
  orbisProfileMap,
}: ConversationListProps) => {
  const zeroConversations = userConversations.length === 0;

  if (zeroConversations) {
    return (
      <Styled.ZeroConvTileContainer>
        <Styled.ZeroConvTile>There are no conversations here</Styled.ZeroConvTile>
      </Styled.ZeroConvTileContainer>
    );
  }
  return (
    <Styled.ConversationTiles>
      {userConversations.map(conversation => {
        const active =
          !!selectedConversation && selectedConversation.peerAddress === conversation.peerAddress;
        return (
          <ConversationTile
            key={conversation.peerAddress}
            active={active}
            conversation={conversation}
            orbisProfile={orbisProfileMap[conversation.peerAddress]}
            handleSelectConversation={handleSelectConversation}
          />
        );
      })}
    </Styled.ConversationTiles>
  );
};

export default ConversationList;
