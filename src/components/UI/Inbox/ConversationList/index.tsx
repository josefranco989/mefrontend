import { IFormattedConversation } from "contexts/Chat/types";
import * as Styled from "./styles";
import { KeyValuePair } from "utilities/types";
import { SelfIdProfile } from "utilities/helpers/selfId";
import ConversationTile from "../ConversationTile";

interface ConversationListProps {
  userConversations: IFormattedConversation[];
  selectedConversation?: IFormattedConversation;
  handleSelectConversation: (peerAddress: string) => void;
  selfIdProfileMap: KeyValuePair<SelfIdProfile>;
}

const ConversationList = ({
  userConversations,
  selectedConversation,
  handleSelectConversation,
  selfIdProfileMap,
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
            selfIdProfile={selfIdProfileMap[conversation.peerAddress]}
            handleSelectConversation={handleSelectConversation}
          />
        );
      })}
    </Styled.ConversationTiles>
  );
};

export default ConversationList;
