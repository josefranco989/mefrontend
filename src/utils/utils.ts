export const MILLISECONDS_MINUTE = 60 * 1000;
export const MILLISECONDS_HOUR = MILLISECONDS_MINUTE * 60;
export const MILLISECONDS_DAY = MILLISECONDS_HOUR * 24;
export const MILLISECONDS_WEEK = MILLISECONDS_DAY * 7;
export const MILLISECONDS_MONTH = MILLISECONDS_DAY * 30;
export const MILLISECONDS_YEAR = MILLISECONDS_MONTH * 12;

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
