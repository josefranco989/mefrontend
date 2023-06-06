import { gql } from "@urql/core";
import {
  DailyCurrencyPriceCandlesDetailsFragment,
  GetHoldingStateQuery,
  GetHoldingStateQueryVariables,
  GetMeTokenHoldersQuery,
  GetMeTokenHoldersQueryVariables,
  HourlyCurrencyPriceCandlesDetailsFragment,
} from "graphql/autogen/types";
import {
  HoldingStateDetails,
  HourlyCurrencyPriceCandlesDetails,
  MeTokenHoldingDetails,
} from "graphql/fragments";
import { MILLISECONDS_WEEK } from "utilities/constants";
import { CurrencyPriceCandle, Holding, MeToken2 } from "web3/types";

import { CLIENTS } from "./client";
import { parseCurrencyPriceCandles, parseHolding, parseMeToken } from "./utils";

const holdingStateQuery = gql`
  query GetHoldingState($limit: Int!, $id: ID!, $metoken: ID!, $weekStart: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
        first: $limit,
        where: {currency: "USD", to_gte: $weekStart},
        orderBy: to,
        orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    },
    holding(
        id: $id
    ) {
      ...HoldingStateDetails
    }
    meToken(
        id: $metoken
    ) {
      ...MeTokenHoldingDetails
    }
  }
  ${MeTokenHoldingDetails}
  ${HoldingStateDetails},
  ${HourlyCurrencyPriceCandlesDetails}
`;

const meTokenHoldersQuery = gql`
  query GetMeTokenHolders($limit: Int!, $meTokenAddress: ID!, $weekStart: BigInt!) {
    meToken(id: $meTokenAddress) {
      ...MeTokenHoldingDetails
    }
  }
  ${MeTokenHoldingDetails}
`;

export const getHoldingState = async (
  chainId: number,
  user: string,
  metoken: string,
  weekStart: number,
  limit = 1000,
): Promise<{
  currencyPriceCandles: CurrencyPriceCandle[];
  holding: Holding | null;
  meToken: MeToken2 | null;
}> => {
  const { data, error } = await CLIENTS[chainId]
    .query<GetHoldingStateQuery, GetHoldingStateQueryVariables>(holdingStateQuery, {
      limit,
      id: `${metoken}/${user}`,
      metoken,
      weekStart,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return { currencyPriceCandles: [], holding: null, meToken: null };
  }
  const currencyPriceCandles = data.currencyPriceCandles.map(
    (
      candle: HourlyCurrencyPriceCandlesDetailsFragment | DailyCurrencyPriceCandlesDetailsFragment,
    ) => parseCurrencyPriceCandles(candle),
  );
  const holding = data.holding ? parseHolding(data.holding) : null;
  const meToken = data.meToken ? parseMeToken(data.meToken) : null;
  return { currencyPriceCandles, holding, meToken };
};

export const getMeTokenHolders = async (
  chainId: number,
  meTokenAddress: string,
  limit = 1000,
): Promise<{
  meToken: MeToken2 | null;
}> => {
  const weekStart = Math.round(Date.now() / 1000 - MILLISECONDS_WEEK / 1000);
  const { data, error } = await CLIENTS[chainId]
    .query<GetMeTokenHoldersQuery, GetMeTokenHoldersQueryVariables>(meTokenHoldersQuery, {
      limit,
      meTokenAddress,
      weekStart,
    })
    .toPromise();
  if (!data) {
    if (error) throw error;
    return { meToken: null };
  }
  const meToken = data.meToken ? parseMeToken(data.meToken) : null;
  return { meToken };
};
