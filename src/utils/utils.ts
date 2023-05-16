import moment from "moment";

export const MILLISECONDS_MINUTE = 60 * 1000;
export const MILLISECONDS_HOUR = MILLISECONDS_MINUTE * 60;
export const MILLISECONDS_DAY = MILLISECONDS_HOUR * 24;
export const MILLISECONDS_WEEK = MILLISECONDS_DAY * 7;
export const MILLISECONDS_MONTH = MILLISECONDS_DAY * 30;
export const MILLISECONDS_YEAR = MILLISECONDS_MONTH * 12;

export const calculatePercentageChange = (
  last: number | string,
  first: number | string,
): number => {
  // Convert to number and default to zero if undefined
  first = +first || 0;
  last = +last || 0;
  if (!first && !last) {
    return 0;
  }
  if (!first) {
    first = last > 1 ? 1 : 0.01;
  }
  return ((last - first) / first) * 100;
};

export const roundTimeUp = (timestamp: number, hourly: boolean): number => {
  const date = new Date(timestamp * 1000);
  if (hourly) {
    date.setHours(date.getHours() + Math.round(date.getMinutes() / 60));
    date.setMinutes(0, 0, 0);
    return (date.getTime() + MILLISECONDS_HOUR) / 1000;
  }
  date.setDate(date.getDate());
  date.setHours(0, 0, 0, 0);
  return date.getTime() / 1000;
};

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

export const getShortenedAddress = (address: string, len = 6): string => {
  const shortenedAddress =
    address.substring(0, len + 2) + "..." + address.substring(address.length - len - 1);
  return shortenedAddress;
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

export const formatNumber = (num: number | string, decimals?: number): string => {
  if (typeof num === "string") num = num.replace(/,/g, "");
  if (!Number(num)) return "0"; // Don't append decimals to 0
  // If number contains 5 decimals than format with appropriate suffix
  if (+num >= 10 ** 5) return formatLargeNumber(Math.abs(+num));
  return (Math.floor(Math.abs(Number(num)) * 1_00) / 1_00).toLocaleString(undefined, {
    minimumFractionDigits: decimals ?? 2,
    maximumFractionDigits: decimals ?? 2,
  });
};

export const formatTickDate = (val: Date, timeframe: string): string => {
  if (timeframe === "24HR") {
    return moment(val).format("H:MM");
  } else if (timeframe === "1W" || timeframe === "1M") {
    return moment(val).format("M/D");
  } else if (timeframe === "1Y") {
    return moment(val).format("MMM");
  } else {
    moment(val).format("MM/YY");
  }
  return "";
};
