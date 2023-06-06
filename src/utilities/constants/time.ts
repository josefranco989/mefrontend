import moment from "moment";

export const MILLISECONDS_MINUTE = 60 * 1000;
export const MILLISECONDS_HOUR = MILLISECONDS_MINUTE * 60;
export const MILLISECONDS_DAY = MILLISECONDS_HOUR * 24;
export const MILLISECONDS_WEEK = MILLISECONDS_DAY * 7;
export const MILLISECONDS_MONTH = MILLISECONDS_DAY * 30;
export const MILLISECONDS_YEAR = MILLISECONDS_MONTH * 12;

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
