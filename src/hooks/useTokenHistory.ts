// TODO: All token amounts should be BigNumber or string, not number

// import { fillMissingCandles } from 'components/Charts/helpers';
// import { getMeTokenHistory } from 'graphql/getMetokenHistory';
import { useCallback, useEffect, useState } from "react";
// import { calculatePercentageChange } from 'utils/utils';
import { TIMEFRAME_TO_SECONDS } from "utils/utils";
import type { MeToken } from "web3/types";

const { REACT_APP_CHAIN_ID } = process.env;

export const useTokenHistory = (
  refresh = 0,
  limit = 1000,
  timeframe: string,
  metoken?: MeToken | null,
): {
  // TODO: Add type
  data: any;
  fetching: boolean;
  error: Error | null;
} => {
  // TODO: Add type

  const [data, setData] = useState<any>({});
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // const fetchData = useCallback(async () => {
  //   if (!REACT_APP_CHAIN_ID || !metoken) return;
  //   try {
  //     setFetching(true);
  //     const {
  //       // currencyPriceCandles,
  //       token: { after, before, latestState },
  //     } = await getMeTokenHistory(
  //       +REACT_APP_CHAIN_ID,
  //       1000,
  //       metoken.address,
  //       timeframe,
  //     );
  //     if (before[0]?.last?.tvl || after[0]?.last?.tvl) {
  //       const { hourly, startTime } = handleTimeframe(after, before, timeframe);
  //       const filledPriceCandles = fillMissingCandles(
  //         // currencyPriceCandles,
  //         startTime,
  //         hourly,
  //       );
  //       if (!filledPriceCandles.length) return;
  //       const candles = createCandles(after.concat(before), filledPriceCandles);
  //       const formattedState = formatLatestState(latestState, candles[0]);
  //       setData({ candles, latestState: formattedState });
  //     }
  //   } catch (fetchError) {
  //     setData({});
  //     setError(fetchError as Error);
  //     // eslint-disable-next-line no-console
  //     console.log('ERROR: ', fetchError);
  //   } finally {
  //     setFetching(false);
  //   }
  // }, [metoken, timeframe]);

  // useEffect(() => {
  //   if (!metoken) return;
  //   fetchData();
  // }, [fetchData, metoken, refresh, timeframe]);

  return { data, fetching, error };
};

// TODO: Add type
const createCandles = (states: any, currencyPrices: any): any => {
  // TODO: Add type
  const candles: any[] = [];
  const stateLen = states.length;
  const currencyLen = currencyPrices.length;
  let statePtr = stateLen - 1;
  let currencyPtr = currencyLen - 1;

  while (statePtr >= 0 && currencyPtr >= 0) {
    if (statePtr > 0 && states[statePtr - 1].end <= currencyPrices[currencyPtr].to) {
      statePtr--;
    }
    // Values are priced in terms of the MeToken collateral token
    // TODO: Handle all collateral currencies besides USD
    candles.push({
      currentRate: states[statePtr].last.currentRate * currencyPrices[currencyPtr].close,
      date: new Date(currencyPrices[currencyPtr].to * 1000),
      sellRate: states[statePtr].last.sellRate * currencyPrices[currencyPtr].close,
      tvl: states[statePtr].last.tvl * currencyPrices[currencyPtr].close,
    });
    currencyPtr--;
  }
  return candles;
};

// TODO: Add type
// const formatLatestState = (latestState: any, earliestState: any) => {
//   const currentRateChange = calculatePercentageChange(
//     latestState.currentRate,
//     earliestState?.currentRate,
//   );
//   const sellRateChange = calculatePercentageChange(
//     latestState.sellRate,
//     earliestState?.sellRate,
//   );
//   const tvlChange = calculatePercentageChange(
//     latestState.tvl,
//     earliestState?.tvl,
//   );
//   return {
//     currentRate: {
//       change: currentRateChange,
//       current: latestState.currentRate,
//     },
//     sellRate: {
//       change: sellRateChange,
//       current: latestState.sellRate,
//     },
//     tvl: {
//       change: tvlChange,
//       current: latestState.tvl,
//     },
//   };
// };

// TODO: Add type
const handleTimeframe = (after: any, before: any, timeframe: string): any => {
  // Get first existing timestamp to determine when to track token states
  const firstTimestamp = before.length ? before[0].end : after[after.length - 1].end;
  const startTime =
    TIMEFRAME_TO_SECONDS[timeframe] > firstTimestamp
      ? TIMEFRAME_TO_SECONDS[timeframe]
      : firstTimestamp;
  const hourly = timeframe === "24HR" || timeframe === "1W";
  return { hourly, startTime };
};
