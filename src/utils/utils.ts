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
