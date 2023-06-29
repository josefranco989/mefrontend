import { Dispatch, FC, SetStateAction, useState } from "react";
import { TIMEFRAMES } from "../CommunitySection/data";
// import LineChartComponent from "./PriceDiscoveryChart";
import { ILineChartData } from "./types";
import { transformPriceDiscoverData } from "./utils";
import theme from "styles/theme/theme";
import { IMetokenDetails } from "utilities/types/metoken";
import * as Styled from "./styles";
import dynamic from "next/dynamic";

const StepLineChart = dynamic(() => import("./TvlChart/index"), {
  ssr: false,
});

const LineChartComponent = dynamic(() => import("./PriceDiscoveryChart/index"), {
  ssr: false,
});

interface ChartSectionProps {
  data: ILineChartData;
  tvl: number;
  metoken: IMetokenDetails | null;
  tokenPrice: number;
  fetchingTokenHistory: boolean;
  setTimeframe: Dispatch<SetStateAction<string>>;
  timeframe: string;
}

export const ChartComponent: FC<ChartSectionProps> = ({
  data,
  tvl,
  tokenPrice,
  fetchingTokenHistory,
  setTimeframe,
  timeframe,
  metoken,
}) => {
  const [selectedChart, setSelectedChart] = useState(0);

  const { chartData, currentValues } = transformPriceDiscoverData(
    data.latestState,
    data.candles?.length - 1,
  );

  const { currentRate, balanceLocked, supply } = data.latestState || {
    currentRate: { current: 0 },
    balanceLocked: { current: 0 },
    supply: { current: 0 },
  };

  const currentSpendRate =
    Number(supply.current) === 0
      ? Number(balanceLocked.current)
      : Number(currentRate.current) + Number(balanceLocked.current) / Number(supply.current);

  return (
    <Styled.ChartSection>
      <Styled.ChartSelectInterface>
        <Styled.ChartSelectPill
          style={{
            background: selectedChart === 0 ? theme.palette.glass100 : theme.palette.glass0,
          }}
          onClick={() => setSelectedChart(0)}
        >
          Token Price
        </Styled.ChartSelectPill>
        <Styled.ChartSelectPill
          onClick={() => setSelectedChart(1)}
          style={{
            background: selectedChart === 1 ? theme.palette.glass100 : theme.palette.glass0,
          }}
        >
          Price Discovery
        </Styled.ChartSelectPill>
      </Styled.ChartSelectInterface>
      {selectedChart === 0 && (
        <StepLineChart
          firstLoadData={data.candles}
          metoken={metoken}
          height={300}
          xKey="date"
          yKey="tvl"
          setTimeframe={setTimeframe}
          timeframe={timeframe}
          timeframes={TIMEFRAMES}
          dataTypes={[
            {
              change: data.latestState?.tvl?.change,
              label: "Total Value Locked (TVL)",
              tooltip: "The total amount of collateral backing the meToken",
              value: Number(tvl),
            },
            {
              change: data.latestState?.currentRate?.change,
              label: "Token Price",
              tooltip: "The current price of a meToken",
              value: tokenPrice,
            },
          ]}
        />
      )}
      {selectedChart === 1 && (
        <LineChartComponent
          data={chartData}
          currentValues={currentValues}
          height={300}
          loading={fetchingTokenHistory}
          setTimeframe={setTimeframe}
          timeframe={timeframe}
          timeframes={[]}
          xKey="supply"
          yKey1="spendRate"
          yKey2="buyRate"
          yKey3="sellRate"
          dataTypes={[
            {
              change: currentRate?.change,
              label: "Buy rate",
              tooltip: "The total amount of collateral backing the meToken",
              value: Number(currentRate.current),
              legendColor: theme.palette.electric400,
            },
            {
              change: data.latestState?.sellRate?.change,
              label: "Sell rate",
              tooltip: "The current price of a meToken",
              value: Number(data.latestState?.sellRate?.current),
              legendColor: theme.palette.red400,
            },
            {
              change: data.latestState?.balanceLocked?.change,
              label: "Spend rate",
              tooltip: "The total amount of collateral backing the meToken",
              value: Number(currentSpendRate),
              legendColor: theme.palette.green400,
            },
            {
              change: supply?.change,
              label: "Supply",
              tooltip: "The current price of a meToken",
              value: Number(supply.current),
            },
          ]}
        />
      )}
    </Styled.ChartSection>
  );
};
