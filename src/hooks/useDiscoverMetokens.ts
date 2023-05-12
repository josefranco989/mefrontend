import { fetchUsers } from "api/users";
import { getMetokens } from "graphql/getMetokens";
// import { useHistory } from 'react-router';
import { MeTokenCardNew } from "utils/types";
// import { calculatePercentageChange } from 'utils/utils';
import { MeToken2 } from "web3/types";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;

export const fetchDiscoverMeTokens = async ({
  first = 12,
  skip = 0,
  timeframe,
}: {
  first: number;
  skip: number;
  timeframe: string;
}) => {
  try {
    const users = await fetchUsers(first, skip);
    const ownerAddresses = users.map(user => user.address || "");

    const subgraphTokens = await getMetokens(+chainId, 1000, timeframe, ownerAddresses);

    const subgraphTokenMap = new Map<string, MeToken2>(
      subgraphTokens.meTokens.map(token => [token.owner.id, token]),
    );
    const emptyFormattedTokens: Array<MeTokenCardNew> = [];

    const formattedTokens = users.reduce((result, token, index) => {
      const { address, publicProfile } = token;
      const { username, description, pfp, cover } = publicProfile;
      const subgraphToken = subgraphTokenMap.get(address || "");
      if (subgraphToken) {
        // FIXME: Solve TVL Hook
        const tvlChange = 0;
        // const tvlChange = calculateTVLChange(subgraphToken);
        const viewMeToken: MeTokenCardNew = {
          id: index + 1,
          // cta: () => router.push(ProfileLocation(address || '')),
          ownerName: username || "",
          ownerAddress: address || "",
          description: description || "",
          tags: [],
          pfp,
          cover,
          metoken: {
            address: subgraphToken?.id || "",
            symbol: subgraphToken?.symbol || "",
            tvl: {
              change: tvlChange,
              current: subgraphToken?.state?.tvl,
            },
          },
        };
        result.push(viewMeToken);
      }
      return result;
    }, emptyFormattedTokens);

    return { formattedTokens, error: false };
  } catch (e) {
    console.log("errored on: ", e);
    return { formattedTokens: [], error: true };
  }
};
