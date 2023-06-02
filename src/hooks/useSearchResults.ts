import { useState, useEffect } from "react";
import { ISearchResult } from "components/SearchBox/types";
import { providers } from "ethers";
import { RPC_URLS } from "web3/constants";
import { getSearchResults } from "api/users";
import { getMetokens } from "graphql/getMetokens";
import { calculatePercentageChange } from "utilities/helpers";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

interface TokenDetails {
  symbol?: string;
  tvl?: number;
  tvlChange?: number;
}

const tvlChange = (firstState: any, latestState: any) => {
  return calculatePercentageChange(latestState.tvl, firstState.last.tvl);
};

const handleSearchResults = async (query: string) => {
  if (!chainId) return [];
  const infuraProvider = new providers.JsonRpcProvider(RPC_URLS[Number(chainId)]);
  let sanitizedQuery: string | null = null;
  if (query.includes(".eth")) {
    sanitizedQuery = await infuraProvider.resolveName(query);
  }
  const dbUsers = await getSearchResults(sanitizedQuery || query);
  console.log({ dbUsers });
  const addresses = dbUsers.map(item => item.address);
  const { meTokens } = await getMetokens(+chainId, 1000, "1W", addresses);
  const metokenMap = new Map<string, TokenDetails>(
    meTokens.map(token => [
      token.owner.id,
      {
        symbol: token.symbol || "",
        tvl: Number(token.state?.tvl) || 0,
        tvlChange: tvlChange(token?.before[0] ?? token?.after[0], token?.state) || 0,
      },
    ]),
  );
  const results: ISearchResult[] = dbUsers.map(user => ({
    address: user.address || "",
    image: user.publicProfile.pfp || "",
    username: user.publicProfile.username,
    symbol: metokenMap.get(user.address || "")?.symbol ?? "",
    tvl: metokenMap.get(user.address || "")?.tvl ?? 0,
    tvlChange: metokenMap.get(user.address || "")?.tvlChange ?? 0,
  }));
  return results;
};

export const useSearchResults = (query: string) => {
  const [searchResults, setSearchResults] = useState<ISearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query === "") {
      setSearchResults([]);
      return;
    }
    (async () => {
      setLoading(true);
      const newResults = await handleSearchResults(query);
      setSearchResults(newResults);
      setLoading(false);
    })();
    // eslint-disable-next-line
  }, [query]);

  return {
    searchResults,
    loading,
  };
};
