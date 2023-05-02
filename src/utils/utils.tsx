import type {
  DailyCurrencyPriceCandlesDetailsFragment,
  DailyMeTokenDetailsFragment,
  DailyTokenHistoryDetailsFragment,
  HoldingStateDetailsFragment,
  HourlyCurrencyPriceCandlesDetailsFragment,
  HourlyMeTokenDetailsFragment,
  HourlyTokenHistoryDetailsFragment,
  LatestMeTokenStateDetailsFragment,
  MeTokenDetailsFragment,
  MeTokenHoldingDetailsFragment,
  PortfolioHistoryDetailsFragment,
  TopHolderDetailsFragment,
  TransactionDetailsFragment,
  UserHoldingStateHistoryDetailsFragment,
} from "graphql/autogen/types";
import type {
  CurrencyPriceCandle,
  Holding,
  MeToken2,
  MeTokenState,
  TokenTransaction,
  User,
} from "web3/types";

export const MILLISECONDS_MINUTE = 60 * 1000;
export const MILLISECONDS_HOUR = MILLISECONDS_MINUTE * 60;
export const MILLISECONDS_DAY = MILLISECONDS_HOUR * 24;
export const MILLISECONDS_WEEK = MILLISECONDS_DAY * 7;
export const MILLISECONDS_MONTH = MILLISECONDS_DAY * 30;
export const MILLISECONDS_YEAR = MILLISECONDS_MONTH * 12;

export const parseMeToken = (
  meTokenDetails:
    | MeTokenState
    | HourlyMeTokenDetailsFragment
    | DailyMeTokenDetailsFragment
    | MeTokenDetailsFragment
    | LatestMeTokenStateDetailsFragment
    | MeTokenHoldingDetailsFragment
    | DailyTokenHistoryDetailsFragment
    | HourlyTokenHistoryDetailsFragment,
): MeToken2 => ({
  ...meTokenDetails,
});

export const TIMEFRAME_TO_SECONDS: { [key: string]: number } = {
  "24HR": Math.round((Date.now() - MILLISECONDS_DAY) / 1000),
  DAY: Math.round((Date.now() - MILLISECONDS_DAY) / 1000),
  "1W": Math.round((Date.now() - MILLISECONDS_WEEK) / 1000),
  WEEK: Math.round((Date.now() - MILLISECONDS_WEEK) / 1000),
  "1M": Math.round((Date.now() - MILLISECONDS_MONTH) / 1000),
  MONTH: Math.round((Date.now() - MILLISECONDS_MONTH) / 1000),
  "1Y": Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
  YEAR: Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
  // TODO: Figure out urql pagination technique to include all. Make all same as year for now
  ALL: Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
};

export const formatLargeNumber = (num: number | string): string => {
  num = Number(num);
  if (num >= 10 ** 12) {
    return `${formatNumber(num / 10 ** 12)}t`;
  }
  if (num >= 10 ** 9) {
    return `${formatNumber(num / 10 ** 9)}b`;
  }
  if (num >= 10 ** 6) {
    return `${formatNumber(num / 10 ** 6)}m`;
  }
  if (num >= 10 ** 5) {
    return `${formatNumber(num / 10 ** 3)}k`;
  }
  return formatNumber(num);
};

// Add commas to large numbers and limit to two decimal places if nonzero
export const formatNumber = (num: number | string, decimals?: number): string => {
  if (typeof num === "string") num = num.replace(/,/g, "");
  if (!Number(num)) return "0"; // Don't append decimals to 0
  // If number contains 5 decimals than format with appropriate suffix
  if (num >= 10 ** 5) return formatLargeNumber(Math.abs(+num));
  return (Math.floor(Math.abs(Number(num)) * 1_00) / 1_00).toLocaleString(undefined, {
    minimumFractionDigits: decimals ?? 2,
    maximumFractionDigits: decimals ?? 2,
  });
};
