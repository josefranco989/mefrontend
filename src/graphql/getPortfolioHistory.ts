import gql from "fake-tag";
import {
  DailyCurrencyPriceCandlesDetailsFragment,
  GetDailyPortfolioHistoryQuery,
  GetDailyPortfolioHistoryQueryVariables,
  GetHourlyPortfolioHistoryQuery,
  GetHourlyPortfolioHistoryQueryVariables,
  HourlyCurrencyPriceCandlesDetailsFragment,
  Hub,
} from "graphql/autogen/types";
import { CLIENTS } from "graphql/client";
import {
  DailyCurrencyPriceCandlesDetails,
  HourlyCurrencyPriceCandlesDetails,
  HubDetails,
  PortfolioHistoryDetails,
} from "graphql/fragments";
import { CurrencyPriceCandle, User } from "web3/types";

import { parseCurrencyPriceCandles, parseUser } from "./utils";
import { TIMEFRAME_TO_SECONDS } from "utilities/helpers";

const hourlyPortfolioHistory = gql`
  query GetHourlyPortfolioHistory($limit: Int!, $user: ID!, $startTime: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit,
      where: {currency: "USD", to_gte: $startTime},
      orderBy: to,
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    },
    hubs(first: 1) {
      ...HubDetails
    },
    user(
      id: $user
    ) {
      ...PortfolioHistoryDetails
    }
  }
  ${HubDetails}
  ${PortfolioHistoryDetails},
  ${HourlyCurrencyPriceCandlesDetails}
`;

const dailyPortfolioHistory = gql`
  query GetDailyPortfolioHistory($limit: Int!, $user: ID!, $startTime: BigInt!) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
        first: $limit,
        where: {currency: "USD", to_gte: $startTime},
        orderBy: to,
        orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    },
    hubs(first: 1) {
      ...HubDetails
    },
    user(
        id: $user
    ) {
      ...PortfolioHistoryDetails
    }
  }
  ${HubDetails}
  ${PortfolioHistoryDetails},
  ${DailyCurrencyPriceCandlesDetails}
`;

const QUERY_MAP: { [key: string]: string } = {
  "24HR": hourlyPortfolioHistory,
  "1W": hourlyPortfolioHistory,
  "1M": dailyPortfolioHistory,
  "1Y": dailyPortfolioHistory,
  ALL: dailyPortfolioHistory,
};

export const getPortfolioHistory = async (
  chainId: number,
  limit = 1000,
  userId: string,
  timeframe: string,
): Promise<{
  currencyPriceCandles: CurrencyPriceCandle[];
  hub: Hub | null;
  user: User | null;
}> => {
  const startTime = TIMEFRAME_TO_SECONDS[timeframe].toString();
  const { data, error } = await CLIENTS[chainId]
    .query<
      GetHourlyPortfolioHistoryQuery | GetDailyPortfolioHistoryQuery,
      GetHourlyPortfolioHistoryQueryVariables | GetDailyPortfolioHistoryQueryVariables
    >(QUERY_MAP[timeframe], {
      limit,
      user: userId,
      startTime,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return { currencyPriceCandles: [], hub: null, user: null };
  }

  const currencyPriceCandles = data.currencyPriceCandles.map(
    (
      candle: HourlyCurrencyPriceCandlesDetailsFragment | DailyCurrencyPriceCandlesDetailsFragment,
    ) => parseCurrencyPriceCandles(candle),
  );

  const hub = data.hubs[0];
  const user = data.user ? parseUser(data.user) : null;

  return { currencyPriceCandles, hub, user };
};
