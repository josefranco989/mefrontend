import { IFormattedConversation } from "./types";
import { getMeTokenHolders } from "graphql/getHoldingState";
import { getMetokensOwner, getOwnersMetoken } from "graphql/getMetoken";
import { getPortfolioHistory } from "graphql/getPortfolioHistory";

export const getHoldersConversations = async (
  conversations: IFormattedConversation[],
  address: string,
  CHAIN_ID: string,
): Promise<IFormattedConversation[]> => {
  if (address && CHAIN_ID) {
    const ownerMeToken = await getOwnersMetoken(+CHAIN_ID, address.toLowerCase());
    if (!ownerMeToken) return [];
    const { id } = ownerMeToken;
    const { meToken } = await getMeTokenHolders(+CHAIN_ID, id);
    if (!meToken) return [];
    const holdersMap = new Map<string, boolean>(
      meToken.holdings?.map(holding => [holding.user.id, true]),
    );
    const holdersConversations = conversations.filter(conversation =>
      holdersMap.has(conversation.peerAddress.toLowerCase()),
    );
    return holdersConversations;
  } else return [];
};

export const getPortfolioConversations = async (
  conversations: IFormattedConversation[],
  address: string,
  CHAIN_ID: string,
): Promise<IFormattedConversation[]> => {
  if (!(address && CHAIN_ID)) return [];
  const { user } = await getPortfolioHistory(+CHAIN_ID, 1000, address.toLowerCase(), "1W");
  if (!user || !user.holdings) return [];
  const userMetokensOwners = await Promise.all(
    user.holdings.map(async item => {
      const metokenAddress = item.id.split("/")[0];
      const metokenOwner = getMetokensOwner(+CHAIN_ID, metokenAddress);
      if (!metokenOwner) return "";
      return metokenOwner;
    }),
  );
  const portfolioConversations = conversations.filter(
    conversation =>
      userMetokensOwners.findIndex(
        // eslint-disable-next-line
        (address: any) => address.toLowerCase() === conversation.peerAddress.toLowerCase(),
      ) !== -1,
  );
  return portfolioConversations;
};
