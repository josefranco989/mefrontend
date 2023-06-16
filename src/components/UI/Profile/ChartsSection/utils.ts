import { IChartData } from "utils/types";
import { ILatestState } from "./types";

const computeSpendRate = (buyRate: number, balanceLocked: number, supply: number): number => {
  if (supply === 0) return balanceLocked;
  return buyRate + balanceLocked / supply;
};

function generateDataPoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  numberOfPoints: number,
): { x: number; y: number }[] {
  const dataPoints = [];
  const deltaX = (x2 - x1) / numberOfPoints;
  const deltaY = (y2 - y1) / numberOfPoints;
  for (let i = 0; i <= numberOfPoints; i++) {
    const newX = x1 + i * deltaX;
    const newY = y1 + i * deltaY;
    dataPoints.push({ x: newX, y: newY });
  }
  return dataPoints;
}

export function transformPriceDiscoverData(
  latestState: ILatestState,
  priceDiscoverPoints: number,
): {
  chartData: Array<{
    supply: number;
    buyRate: number;
    sellRate: number;
    spendRate: number;
  }>;
  currentValues: {
    supply: number;
    buyRate: number;
    sellRate: number;
    spendRate: number;
  };
} {
  if (!latestState || !priceDiscoverPoints)
    return {
      chartData: [],
      currentValues: {
        supply: 0,
        buyRate: 0,
        sellRate: 0,
        spendRate: 0,
      },
    };
  const {
    currentRate: currentRateObj,
    balanceLocked: balanceLockedObj,
    supply: supplyObj,
  } = latestState;

  const buyRate = Number(currentRateObj?.current || "0");
  const balanceLocked = Number(balanceLockedObj?.current || "0");
  const supply = Number(supplyObj?.current || "0");

  const minSupply = 0;
  const maxSupply = supply / 0.75; // Current supply point will be at 75% on x-axis

  const minBuyRate = 0;
  const maxBuyRate = buyRate / 0.75;

  const supplyBuyRateDataPoints = generateDataPoints(
    minSupply,
    minBuyRate,
    maxSupply,
    maxBuyRate,
    priceDiscoverPoints,
  );

  const data: Array<{
    supply: number;
    buyRate: number;
    sellRate: number;
    spendRate: number;
  }> = [];

  for (let i = 0; i < priceDiscoverPoints; i++) {
    const { x: _supply, y: _buyRate } = supplyBuyRateDataPoints[i];
    const sellRate = _buyRate * 0.8;
    const spendRate = computeSpendRate(_buyRate, balanceLocked, _supply);
    data.push({
      supply: Number(_supply.toFixed(2)),
      sellRate,
      buyRate: _buyRate,
      spendRate,
    });
  }

  return {
    chartData: data,
    currentValues: {
      supply,
      buyRate,
      sellRate: buyRate * 0.8,
      spendRate: 0,
    },
  };
}

export const generateOneWeekDatesArray = (): Date[] => {
  const now = new Date();
  // floor current date to last hour
  now.setHours(now.getHours() - Math.round(now.getMinutes() / 60));
  now.setMinutes(0, 0, 0);
  const timestamp = now.getTime();
  const dates: Array<Date> = [];
  for (let i = 0; i < 168; i++) {
    const newDate = new Date(timestamp - i * 3600000);
    dates.push(newDate);
  }
  return dates;
};

export const getMockChartData = (): Array<IChartData> => {
  const mockChartData: Array<IChartData> = generateOneWeekDatesArray().map(date => {
    const chartDataItem: IChartData = {
      tvl: 0,
      date,
    };
    return chartDataItem;
  });
  return mockChartData;
};
