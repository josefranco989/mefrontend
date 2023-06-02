import gql from "fake-tag";
import {
  DailyCurrencyPriceCandlesDetailsFragment,
  GetDailyProfileOverviewQuery,
  GetDailyProfileOverviewQueryVariables,
  GetHourlyProfileOverviewQuery,
  GetHourlyProfileOverviewQueryVariables,
  HourlyCurrencyPriceCandlesDetailsFragment,
} from "graphql/autogen/types";
import {
  DailyCurrencyPriceCandlesDetails,
  DailyTokenHistoryDetails,
  HourlyCurrencyPriceCandlesDetails,
  HourlyTokenHistoryDetails,
  ProfileOverviewDetails,
} from "graphql/fragments";
import { TIMEFRAME_TO_SECONDS } from "utilities/helpers";
import { CurrencyPriceCandle, MeTokenState, User } from "web3/types";

import { CLIENTS } from "./client";
import { parseCurrencyPriceCandles, parseMeTokenState, parseUser } from "./utils";

const hourlyProfileQuery = gql`
  query GetHourlyProfileOverview($limit: Int!, $startTime: BigInt, $user: ID!, $metoken: String) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...ProfileOverviewDetails
    }
    before: hourlyMeTokenStates(
      first: $limit
      where: { end_lte: $startTime, metoken: $metoken }
      orderBy: end
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
    after: hourlyMeTokenStates(
      first: $limit
      where: { start_gte: $startTime, metoken: $metoken }
      orderBy: start
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
  }
  ${ProfileOverviewDetails}
  ${HourlyCurrencyPriceCandlesDetails}
  ${HourlyTokenHistoryDetails}
`;

const dailyProfileQuery = gql`
  query GetDailyProfileOverview($limit: Int!, $startTime: BigInt, $user: ID!, $metoken: String) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...ProfileOverviewDetails
    }
    before: dailyMeTokenStates(
      first: $limit
      where: { end_lte: $startTime, metoken: $metoken }
      orderBy: end
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
    after: dailyMeTokenStates(
      first: $limit
      where: { start_gte: $startTime, metoken: $metoken }
      orderBy: start
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
  }
  ${ProfileOverviewDetails}
  ${DailyCurrencyPriceCandlesDetails}
  ${DailyTokenHistoryDetails}
`;

const QUERY_MAP: { [key: string]: string } = {
  DAY: hourlyProfileQuery,
  WEEK: hourlyProfileQuery,
  MONTH: dailyProfileQuery,
  YEAR: dailyProfileQuery,
};

export const getProfileOverview = async (
  chainId: number,
  userId: string,
  metoken: string,
  limit = 1,
): Promise<{
  currencyPriceCandles: CurrencyPriceCandle[];
  user: User | null;
  after: MeTokenState[];
  before: MeTokenState[];
}> => {
  const startTime = TIMEFRAME_TO_SECONDS["WEEK"];
  metoken = metoken.toLowerCase();
  const { data, error } = await CLIENTS[chainId]
    .query<
      GetDailyProfileOverviewQuery | GetHourlyProfileOverviewQuery,
      GetDailyProfileOverviewQueryVariables | GetHourlyProfileOverviewQueryVariables
    >(QUERY_MAP["WEEK"], {
      limit,
      startTime,
      metoken,
      user: userId,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return { currencyPriceCandles: [], user: null, after: [], before: [] };
  }

  const currencyPriceCandles = data.currencyPriceCandles.map(
    (
      candle: HourlyCurrencyPriceCandlesDetailsFragment | DailyCurrencyPriceCandlesDetailsFragment,
    ) => parseCurrencyPriceCandles(candle),
  );

  const user = data.user ? parseUser(data.user) : null;

  const after = data.after.map((state: MeTokenState) => parseMeTokenState(state));
  const before = data.before.map((state: MeTokenState) => parseMeTokenState(state));
  return { currencyPriceCandles, user, after, before };
};
