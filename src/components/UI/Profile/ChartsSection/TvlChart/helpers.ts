import { MILLISECONDS_DAY, MILLISECONDS_HOUR, roundTimeUp } from "utilities/constants/time";

export const createBondingCurveData = (currentSupply: number): number[] => {
  const partition = currentSupply / 20;
  const arr = [0];
  let ptr = partition;
  while (ptr <= currentSupply * 1.4) {
    arr.push(ptr);
    ptr += partition;
  }
  return arr;
};

// Helper function to account for gaps in chainlink price feed. Hard code value of one since asset being tracked is in USD
export const fillMissingCandles = (
  // candles: any,
  startTime: number,
  hourly: boolean,
): {
  close: number;
  to: number;
}[] => {
  const filledCandles = [];
  const currentTime = Math.round(Date.now() / 1000);
  const incrementValue = (hourly ? MILLISECONDS_HOUR : MILLISECONDS_DAY) / 1000;
  const roundedStartTime = roundTimeUp(startTime, hourly);
  for (let i = roundedStartTime; i <= currentTime + incrementValue; i += incrementValue) {
    filledCandles.push({ close: 1, to: i });
  }
  return filledCandles.reverse();
};
