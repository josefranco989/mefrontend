import moment from "moment";
import {
  MILLISECONDS_DAY,
  MILLISECONDS_HOUR,
  MILLISECONDS_MONTH,
  MILLISECONDS_WEEK,
  MILLISECONDS_YEAR,
} from "utilities/constants";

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

export const getRelativeTime = (timestamp: number): string => {
  timestamp = Number(timestamp);
  if (isNaN(timestamp)) return "";

  const msInMinute = 60 * 1000;
  const msInHour = msInMinute * 60;
  const msInDay = msInHour * 24;
  const msInMonth = msInDay * 30;
  const msInYear = msInDay * 365;

  const elapsed = new Date().getTime() - timestamp;

  if (elapsed < msInMinute) return Math.floor(elapsed / 1000) + "s ago";
  if (elapsed < msInHour) return Math.floor(elapsed / msInMinute) + "m ago";
  if (elapsed < msInDay) return Math.floor(elapsed / msInHour) + "h ago";
  if (elapsed < msInMonth) return Math.floor(elapsed / msInDay) + "d ago";
  if (elapsed < msInYear) return Math.floor(elapsed / msInMonth) + "mo ago";
  return Math.floor(elapsed / msInYear) + "y ago";
};
