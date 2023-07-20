import { Dispatch, FC, SetStateAction, useState } from "react";
import { TIMEFRAMES } from "../CommunitySection/data";
import { ILineChartData } from "./types";
import { transformPriceDiscoverData } from "./utils";
import theme from "styles/theme/theme";
import { IMetokenDetails } from "utilities/types/metoken";
import dynamic from "next/dynamic";
import { fetchTokenHistory } from "hooks/useTokenHistory";
import * as Styled from "./styles";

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

  const [refreshedData, setRefreshedData] = useState<any>(data);

  const onTimeframeChange = async (frame: string) => {
    const { data } = await fetchTokenHistory({
      refresh: 0,
      limit: 1000,
      timeframe: frame,
      metoken: metoken as any,
    });
    setTimeframe(frame);
    setRefreshedData(data);
  };

  const { chartData, currentValues } = transformPriceDiscoverData(
    data.latestState,
    data.candles?.length - 1,
  );

  const { currentRate, supply, sellRate, spendRate } = refreshedData.latestState || {
    currentRate: { current: 0 },
    balanceLocked: { current: 0 },
    supply: { current: 0 },
    sellRate: { current: 0 },
    spendRate: { current: 0 },
  };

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
          data={refreshedData.candles}
          height={300}
          xKey="date"
          yKey="tvl"
          setTimeframe={setTimeframe}
          timeframe={timeframe}
          onTimeframeChange={onTimeframeChange}
          timeframes={TIMEFRAMES}
          dataTypes={[
            {
              change: refreshedData.latestState?.tvl?.change,
              label: "Total Value Locked (TVL)",
              tooltip: "The total amount of collateral backing the meToken",
              value: Number(tvl),
            },
            {
              change: refreshedData.latestState?.currentRate?.change,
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
              change: sellRate?.change,
              label: "Sell rate",
              tooltip: "The current price of a meToken",
              value: Number(sellRate?.current),
              legendColor: theme.palette.red400,
            },
            {
              change: spendRate?.change,
              label: "Spend rate",
              tooltip: "The total amount of collateral backing the meToken",
              value: Number(spendRate?.current),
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
