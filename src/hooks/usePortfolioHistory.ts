import { fillMissingCandles } from "components/UI/Profile/ChartsSection/TvlChart/helpers";
import { getPortfolioHistory } from "graphql/getPortfolioHistory";
import { useCallback, useEffect, useState } from "react";
import { calculatePercentageChange } from "utilities/helpers";
import { TIMEFRAME_TO_SECONDS } from "utilities/helpers";
// import { spendRate } from 'web3/helpers';
import { spendRate } from "utilities/helpers";

export const usePortfolioHistory = (
  refresh = 0,
  user: string,
  timeframe: string,
): {
  fetching: boolean;
  error: Error | null;
  // TODO: Add type
  portfolioData: any;
} => {
  // const { chainId } = useWallet();
  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  // TODO: Add type
  const [portfolioData, setPortfolioData] = useState<any>({
    candles: [],
    latestState: {},
  });

  const fetchData = useCallback(async () => {
    if (!chainId) return;
    try {
      setFetching(true);
      const { hub, user: userHoldings } = await getPortfolioHistory(
        +chainId,
        1000,
        user.toLowerCase(),
        timeframe,
      );
      if (!userHoldings?.holdings) return;
      if (userHoldings.holdings.length) {
        const { hourly, startTime } = handleTimeframe(userHoldings.holdings, timeframe);
        const filledPortfolioCandles = fillMissingCandles(
          // currencyPriceCandles,
          startTime,
          hourly,
        );
        const candles = createPortfolioCandles(hub, filledPortfolioCandles, userHoldings.holdings);
        const latestState = formatLatestState(candles[candles.length - 1], candles[0]);
        setPortfolioData({ candles, latestState });
      }
    } catch (fetchError) {
      setPortfolioData({ candles: [], latestState: {} });
      setError(fetchError as Error);
      console.log("Error: ", fetchError);
    } finally {
      setFetching(false);
    }
  }, [chainId, timeframe, user]);

  useEffect(() => {
    if (!user) return;
    fetchData();
  }, [fetchData, user, refresh]);

  return { error, fetching, portfolioData };
};

// TODO: Add type
const createPortfolioCandles = (
  // TODO: Add type
  hub: any,
  currencyPrices: any,
  holdings: any,
) => {
  const portfolioStateCandles = [];
  const chronologicalStates = createChronologicalHoldingStates(hub, holdings);
  const currencyLen = currencyPrices.length;
  const stateLen = chronologicalStates.length;
  let currencyPtr = currencyLen - 1;
  let statePtr = stateLen - 1;
  let current = 0;
  let sellable = 0;
  let spendable = 0;
  const firstCandleTimestamp = currencyPrices[currencyLen - 1].to;
  while (currencyPtr >= 0) {
    const { to } = currencyPtr > 0 ? currencyPrices[currencyPtr - 1] : currencyPrices[currencyPtr];
    const timestamp = statePtr >= 0 ? chronologicalStates[statePtr].timestamp : 0;
    const currencyStart = currencyPtr === currencyLen - 1;

    // If state timestamps are less then first currency candle then aggregate to retrieve current portfolio state.
    if (statePtr >= 0 && currencyStart && timestamp < firstCandleTimestamp) {
      const { currentDiff, sellDiff, spendDiff } = parseCurrentHoldingsFromState(
        chronologicalStates[statePtr],
      );
      current += currentDiff;
      sellable += sellDiff;
      spendable += spendDiff;
      statePtr--;
    } else if (statePtr >= 0 && !currencyStart && timestamp < to) {
      const { currentDiff, sellDiff, spendDiff } = parseCurrentHoldingsFromState(
        chronologicalStates[statePtr],
      );
      current += currentDiff;
      sellable += sellDiff;
      spendable += spendDiff;
      statePtr--;
    } else {
      currencyPtr--;
      portfolioStateCandles.push({
        date: new Date(to * 1000),
        current,
        sellable,
        spendable,
      });
    }
  }
  return portfolioStateCandles;
};

// TODO: Add type
const createChronologicalHoldingStates = (hub: any, holdings: any) => {
  // TODO: Add type
  const chronologicalStates: any[] = [];
  // TODO: Add type
  holdings.forEach((holding: any) => {
    const startState = holding.startState[0];
    // If state exists before the beginning of the given timeframe then track.
    // TODO: Add type
    let prevState: any = null;
    // console.log('HOLDING: ', holding)
    if (startState) {
      const {
        amount,
        tokenState: { balanceLocked, balancePooled, currentRate, sellRate, supply },
        timestamp,
      } = startState;
      // Base X harcoded as 1
      const spendAmount = spendRate(
        balanceLocked,
        balancePooled,
        1,
        hub.baseY,
        amount,
        hub.reserveWeight,
        supply,
      );
      const currentState = {
        amount,
        currentAmount: amount * currentRate,
        sellAmount: amount * sellRate,
        sellRate,
        spendAmount,
        timestamp,
      };
      chronologicalStates.push({ ...currentState, prevState });
      prevState = currentState;
    }
    // Reverse since timestamp are in desc order
    // TODO: Add type
    holding.stateHistory.reverse().forEach((state: any) => {
      const {
        amount,
        tokenState: { balanceLocked, balancePooled, currentRate, sellRate, supply },
        timestamp,
      } = state;
      // Base X harcoded as 1
      const spendAmount = spendRate(
        balanceLocked,
        balancePooled,
        1,
        hub.baseY,
        amount,
        hub.reserveWeight,
        supply,
      );
      const currentState = {
        amount,
        currentAmount: amount * currentRate,
        sellAmount: amount * sellRate,
        spendAmount,
        timestamp,
      };
      chronologicalStates.push({ ...currentState, prevState });
      prevState = currentState;
    });
  });
  return chronologicalStates.sort((a, b) => b.timestamp - a.timestamp);
};

// TODO: Add type
const formatLatestState = (latestState: any, earliestState: any) => {
  const currentChange = calculatePercentageChange(latestState.current, earliestState.current);
  const sellableChange = calculatePercentageChange(latestState.sellable, earliestState.sellable);
  const spendableChange = calculatePercentageChange(latestState.spendable, earliestState.spendable);
  return {
    current: {
      change: currentChange,
      current: latestState.current,
    },
    sellable: {
      change: sellableChange,
      current: latestState.sellable,
    },
    spendable: {
      change: spendableChange,
      current: latestState.spendable,
    },
  };
};

// TODO: Add type
const handleTimeframe = (holdings: any, timeframe: string): any => {
  let firstTimestamp = 0;
  // TODO: Add type
  holdings.forEach((holding: any) => {
    const { startState, stateHistory } = holding;
    const earliestTime = startState.length
      ? startState[0].timestamp
      : stateHistory[stateHistory.length - 1].timestamp;
    if (!firstTimestamp || firstTimestamp > earliestTime) firstTimestamp = earliestTime;
  });
  const startTime =
    TIMEFRAME_TO_SECONDS[timeframe] > firstTimestamp
      ? TIMEFRAME_TO_SECONDS[timeframe]
      : firstTimestamp;
  const hourly = timeframe === "24HR" || timeframe === "1W";
  return { hourly, startTime };
};

// TODO: Add type
const parseCurrentHoldingsFromState = (state: any): any => {
  const { currentAmount, sellAmount, spendAmount, prevState } = state;
  let currentDiff = currentAmount;
  let sellDiff = sellAmount;
  let spendDiff = spendAmount;
  if (prevState) {
    currentDiff = currentAmount - prevState.currentAmount;
    sellDiff = sellAmount - prevState.sellAmount;
    spendDiff = spendAmount - prevState.spendAmount;
  }
  return { currentDiff, sellDiff, spendDiff };
};
