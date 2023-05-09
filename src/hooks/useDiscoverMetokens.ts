import { fetchUsers } from "api/usersApi";
import { getMetokens } from "graphql/getMetokens";
import { ProfileLocation } from "Locations";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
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
    const tokens = await fetchUsers(first, skip);
    const ownerAddresses = tokens.map(token => token.address || "");

    const subgraphTokens = await getMetokens(+chainId, 1000, timeframe, ownerAddresses);

    const subgraphTokenMap = new Map<string, MeToken2>(
      subgraphTokens.meTokens.map(token => [token.owner.id, token]),
    );
    const emptyFormattedTokens: Array<MeTokenCardNew> = [];

    const formattedTokens = tokens.reduce((result, token, index) => {
      const { name, address, description, tags, image, background } = token;
      const subgraphToken = subgraphTokenMap.get(address || "");
      if (subgraphToken) {
        const tvlChange = 0;
        const viewMeToken: MeTokenCardNew = {
          id: index + 1,
          // cta: () => router.push(ProfileLocation(address || '')),
          ownerName: name || "",
          ownerAddress: address || "",
          description: description || "",
          tags: tags || [],
          image,
          background,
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
