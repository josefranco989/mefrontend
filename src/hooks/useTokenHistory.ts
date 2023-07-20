// TODO: All token amounts should be BigNumber or string, not number

import { fillMissingCandles } from "components/UI/Profile/ChartsSection/TvlChart/helpers";
import { getMeTokenHistory } from "graphql/getMetokenHistory";
import { calculatePercentageChange } from "utilities/helpers";
import { TIMEFRAME_TO_SECONDS } from "utilities/helpers";
import type { MeToken } from "web3/types";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;

// type FetchTokenHistoryResponse =
//   | {
//       data: {
//         candles: any;
//         latestState: {
//           currentRate: { change: number; current: any };
//           sellRate: { change: number; current: any };
//           tvl: { change: number; current: any };
//         };
//       };
//       error: boolean;
//     }
//   | { data: { candles: never[]; latestState: never[] }; error: boolean }
//   | undefined;

export const fetchTokenHistory = async ({
  // refresh,
  // limit,
  timeframe,
  metoken,
}: {
  refresh: number;
  limit: number;
  timeframe: string;
  metoken: MeToken | null;
}) => {
  // TODO: Add type

  try {
    if (!metoken) return { data: {}, error: false };

    const {
      token: { after, before, latestState },
    } = await getMeTokenHistory(+chainId, 1000, metoken.address, timeframe);

    if (before[0]?.last?.tvl || after[0]?.last?.tvl) {
      const { hourly, startTime } = handleTimeframe(after, before, timeframe);
      const filledPriceCandles = fillMissingCandles(
        // currencyPriceCandles,
        startTime,
        hourly,
      );

      if (!metoken) return { data: {}, error: false };

      const candles = createCandles(after.concat(before), filledPriceCandles);
      const formattedState = formatLatestState(latestState, candles[0]);
      return {
        data: { candles, latestState: formattedState },
        error: false,
      };
    }
    return { data: {}, error: false };
  } catch (e) {
    console.log("Error :( ", e);
    return { data: {}, error: true };
  }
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
      supply: states[statePtr].last.supply * currencyPrices[currencyPtr].close,
      tvl: states[statePtr].last.tvl * currencyPrices[currencyPtr].close,
      spendRate: states[statePtr].last.spendRate * currencyPrices[currencyPtr].close,
      balancePooled: states[statePtr].last.balancePooled * currencyPrices[currencyPtr].close,
      balanceLocked: states[statePtr].last.balanceLocked * currencyPrices[currencyPtr].close,
    });
    currencyPtr--;
  }
  return candles;
};

// TODO: Add type
const formatLatestState = (latestState: any, earliestState: any) => {
  const currentRateChange = calculatePercentageChange(
    latestState.currentRate,
    earliestState?.currentRate,
  );
  const sellRateChange = calculatePercentageChange(latestState.sellRate, earliestState?.sellRate);
  const spendRateChange = calculatePercentageChange(
    latestState.spendRate,
    earliestState?.spendRate,
  );
  const tvlChange = calculatePercentageChange(latestState.tvl, earliestState?.tvl);
  const supplyChange = calculatePercentageChange(latestState.supply, earliestState?.supply);
  const balancePooledChange = calculatePercentageChange(
    latestState.balancePooled,
    earliestState?.balancePooled,
  );
  const balanceLockedChange = calculatePercentageChange(
    latestState.balanceLocked,
    earliestState?.balanceLocked,
  );
  return {
    currentRate: {
      change: currentRateChange,
      current: latestState.currentRate,
    },
    sellRate: {
      change: sellRateChange,
      current: latestState.sellRate,
    },
    tvl: {
      change: tvlChange,
      current: latestState.tvl,
    },
    supply: {
      change: supplyChange,
      current: latestState.supply,
    },
    balanceLocked: {
      change: balanceLockedChange,
      current: latestState.balanceLocked,
    },
    balancePooled: {
      change: balancePooledChange,
      current: latestState.balancePooled,
    },
    spendRate: {
      change: spendRateChange,
      current: latestState.spendRate,
    },
  };
};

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
