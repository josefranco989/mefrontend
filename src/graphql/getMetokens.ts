import gql from "fake-tag";
import {
  DailyMeTokenDetailsFragment,
  GetDailyMeTokensQuery,
  GetDailyMeTokensQueryVariables,
  GetHourlyMeTokensQuery,
  GetHourlyMeTokensQueryVariables,
  GetMeTokensWeeklyHistoryQuery,
  GetMeTokensWeeklyHistoryQueryVariables,
  HourlyMeTokenDetailsFragment,
  MeTokenWeeklyDetailsFragment,
} from "graphql/autogen/types";
import { CLIENTS } from "./client";
import {
  DailyCurrencyPriceCandlesDetails,
  DailyMeTokenDetails,
  HourlyCurrencyPriceCandlesDetails,
  HourlyMeTokenDetails,
  MeTokenWeeklyDetails,
} from "graphql/fragments";
import { TIMEFRAME_TO_SECONDS } from "utils/utils";
import { MeToken2 } from "web3/types";

import { parseMeToken } from "./utils";

// const priorityHourlyQuery = gql`
//   query GetHourlyPriorityMeTokens($priorityOwners: [String!], $startTime: BigInt!) {
//     meTokens(where: {owner_in: $priorityOwners}) {
//       ...HourlyMeTokenDetails
//     }
//   }
//   # ${HourlyCurrencyPriceCandlesDetails}
//   ${HourlyMeTokenDetails}
// `;

// const paginatedHourlyQuery = gql`
//   query GetHourlyPaginatedMeTokens($first: Int!, $skip: Int!, $priorityOwners: [String!], $startTime: BigInt!) {
//     meTokens(first: $first, skip: $skip, where: { owner_not_in: $priorityOwners }) {
//       ...HourlyMeTokenDetails
//     }
//   }
//   # ${HourlyCurrencyPriceCandlesDetails}
//   ${HourlyMeTokenDetails}
// `;

// TODO: Remove hardcoded currency candles and get currency from token
const metokensHourlyQuery = gql`
  query GetHourlyMeTokens($limit: Int!, $startTime: BigInt!) {
    meTokens(first: $limit) {
      ...HourlyMeTokenDetails
    }
  }
  # ${HourlyCurrencyPriceCandlesDetails}
  ${HourlyMeTokenDetails}
`;

const metokensDailyQuery = gql`
  query GetDailyMeTokens($limit: Int!, $startTime: BigInt!) {
    meTokens(first: $limit) {
      ...HourlyMeTokenDetails
    }
  }
  # ${DailyCurrencyPriceCandlesDetails}
  ${DailyMeTokenDetails}
`;

const metokensSearchQuery = gql`
  query GetMeTokensWeeklyHistory($limit: Int!, $startTime: BigInt!, $users: [String!]) {
    meTokens(first: $limit, where: { owner_in: $users }) {
      ...MeTokenWeeklyDetails
    }
  }
  ${MeTokenWeeklyDetails}
`;

const QUERY_MAP: { [key: string]: string } = {
  DAY: metokensHourlyQuery,
  WEEK: metokensHourlyQuery,
  MONTH: metokensDailyQuery,
  YEAR: metokensDailyQuery,
};

// export const getPaginatedMetokens = async (
//   chainId: number,
//   first = 12,
//   skip = 0,
//   priorityOwners = [''],
//   timeframe: string,
// ): Promise<{
//   meTokens: MeToken2[];
// }> => {
//   const startTime = TIMEFRAME_TO_SECONDS[timeframe];
//   const { data, error } = await CLIENTS[chainId]
//     .query<GetHourlyMeTokensQuery>(paginatedHourlyQuery, {
//       first,
//       skip,
//       priorityOwners,
//       startTime,
//     })
//     .toPromise();
//   if (!data) {
//     if (error) {
//       throw error;
//     }
//     return { meTokens: [] };
//   }
//   const meTokens = data.meTokens.map(
//     (
//       token:
//         | HourlyMeTokenDetailsFragment
//         | DailyMeTokenDetailsFragment
//         | MeTokenWeeklyDetailsFragment,
//     ) => parseMeToken(token),
//   );
//   return { meTokens };
// };

// export const getPriorityMetokens = async (
//   chainId: number,
//   priorityOwners = [''],
//   timeframe: string,
// ): Promise<{
//   meTokens: MeToken2[];
// }> => {
//   const startTime = TIMEFRAME_TO_SECONDS[timeframe];
//   const { data, error } = await CLIENTS[chainId]
//     .query<GetHourlyMeTokensQuery>(priorityHourlyQuery, {
//       priorityOwners,
//       startTime,
//     })
//     .toPromise();
//   if (!data) {
//     if (error) {
//       throw error;
//     }
//     return { meTokens: [] };
//   }
//   const meTokens = data.meTokens.map(
//     (
//       token:
//         | HourlyMeTokenDetailsFragment
//         | DailyMeTokenDetailsFragment
//         | MeTokenWeeklyDetailsFragment,
//     ) => parseMeToken(token),
//   );
//   return { meTokens };
// };

export const getMetokens = async (
  chainId: number,
  limit = 1000,
  timeframe: string,
  users?: string[],
) => {
  console.log("Inside GQL Hook: getMeTokens()");

  const startTime = TIMEFRAME_TO_SECONDS[timeframe];
  const { data, error } = await CLIENTS[chainId]
    .query<
      GetHourlyMeTokensQuery | GetDailyMeTokensQuery | GetMeTokensWeeklyHistoryQuery,
      | GetHourlyMeTokensQueryVariables
      | GetDailyMeTokensQueryVariables
      | GetMeTokensWeeklyHistoryQueryVariables
    >(users ? metokensSearchQuery : QUERY_MAP[timeframe], {
      limit,
      startTime,
      users,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }
    return { meTokens: [] };
  }
  const meTokens = data.meTokens.map(
    (
      token:
        | HourlyMeTokenDetailsFragment
        | DailyMeTokenDetailsFragment
        | MeTokenWeeklyDetailsFragment,
    ) => parseMeToken(token),
  );
  return { meTokens };
};
