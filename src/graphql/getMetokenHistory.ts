import gql from "fake-tag";
import {
  DailyCurrencyPriceCandlesDetailsFragment,
  GetDailyMeTokenHistoryQuery,
  GetDailyMeTokenHistoryQueryVariables,
  GetHourlyMeTokenHistoryQuery,
  GetHourlyMeTokenHistoryQueryVariables,
  HourlyCurrencyPriceCandlesDetailsFragment,
} from "graphql/autogen/types";
import { CLIENTS } from "graphql/client";
import {
  DailyCurrencyPriceCandlesDetails,
  DailyTokenHistoryDetails,
  HourlyCurrencyPriceCandlesDetails,
  HourlyTokenHistoryDetails,
  LatestMeTokenStateDetails,
} from "graphql/fragments";
import { TIMEFRAME_TO_SECONDS } from "utilities/helpers";
import { CurrencyPriceCandle, MeToken2, MeTokenState } from "web3/types";

import { parseCurrencyPriceCandles, parseMeToken, parseMeTokenState } from "./utils";

const hourlyTokenHistory = gql`
  query GetHourlyMeTokenHistory($metoken: ID!, $limit: Int!, $startTime: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    token: meToken(id: $metoken) {
      latestState: state {
        id
        currentRate
        sellRate
        tvl
        supply
        balanceLocked
        balancePooled
        spendRate
      }
      after: hourlyStates(
        first: $limit
        where: { end_gte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...HourlyTokenHistoryDetails
      }
      before: hourlyStates(
        first: 1
        where: { end_lte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...HourlyTokenHistoryDetails
      }
    }
  }
  ${HourlyTokenHistoryDetails}
  ${HourlyCurrencyPriceCandlesDetails}
  ${LatestMeTokenStateDetails}
`;

const dailyTokenHistory = gql`
  query GetDailyMeTokenHistory($metoken: ID!, $limit: Int!, $startTime: BigInt!) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    token: meToken(id: $metoken) {
      latestState: state {
        id
        currentRate
        sellRate
        tvl
        supply
        balanceLocked
        balancePooled
        spendRate
      }
      after: dailyStates(
        first: $limit
        where: { end_gte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...DailyTokenHistoryDetails
      }
      before: dailyStates(
        first: 1
        where: { end_lte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...DailyTokenHistoryDetails
      }
    }
  }
  ${DailyTokenHistoryDetails}
  ${DailyCurrencyPriceCandlesDetails}
  ${LatestMeTokenStateDetails}
`;

const QUERY_MAP: { [key: string]: string } = {
  "24HR": hourlyTokenHistory,
  "1W": hourlyTokenHistory,
  "1M": dailyTokenHistory,
  "1Y": dailyTokenHistory,
  ALL: dailyTokenHistory,
};

export const getMeTokenHistory = async (
  chainId: number,
  limit = 1000,
  metoken: string,
  timeframe: string,
): Promise<{
  currencyPriceCandles: CurrencyPriceCandle[];
  token: {
    latestState: MeToken2;
    after: MeTokenState[];
    before: MeTokenState[];
  };
}> => {
  metoken = metoken.toLowerCase();
  const startTime = TIMEFRAME_TO_SECONDS[timeframe].toString();
  const { data, error } = await CLIENTS[chainId]
    .query<
      GetHourlyMeTokenHistoryQuery | GetDailyMeTokenHistoryQuery,
      GetHourlyMeTokenHistoryQueryVariables | GetDailyMeTokenHistoryQueryVariables
    >(QUERY_MAP[timeframe], {
      limit,
      metoken,
      startTime,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return {
      currencyPriceCandles: [],
      token: { latestState: {} as MeToken2, after: [], before: [] },
    };
  }

  const currencyPriceCandles = data.currencyPriceCandles.map(
    (
      candle: HourlyCurrencyPriceCandlesDetailsFragment | DailyCurrencyPriceCandlesDetailsFragment,
    ) => parseCurrencyPriceCandles(candle),
  );
  if (!data.token) {
    return {
      currencyPriceCandles: [],
      token: { latestState: {} as MeToken2, after: [], before: [] },
    };
  }
  const latestState = parseMeToken(data.token.latestState);

  const after = data.token.after.map((state: MeTokenState) => parseMeTokenState(state));
  const before = data.token.before.map((state: MeTokenState) => parseMeTokenState(state));

  return { currencyPriceCandles, token: { after, before, latestState } };
};
