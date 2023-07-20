import { SetStateAction, useMemo } from "react";
import { InfoOutlined } from "@mui/icons-material";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { capitalize } from "lodash";
import AutoSizer from "react-virtualized-auto-sizer";
import { CartesianGrid, Line, LineChart, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import logo from "images/me.svg";
import theme from "styles/theme/theme";
import { IconButton, useMediaQuery, Tooltip as MuiTooltip } from "@mui/material";
import { breakpoints } from "styles/theme";
import { formatNumber, formatSupplyTick } from "utilities/helpers";
import { getMockChartData } from "../utils";
import * as Styled from "./styles";

type DataType = {
  change: number;
  value: number;
  label: string;
  tooltip: string;
  legendColor?: string;
};

type StepLineChartProps = {
  // TODO: Add type for data
  // eslint-disable-next-line
  data: any[] | undefined;
  currentValues: {
    supply: number;
    buyRate: number;
    sellRate: number;
    spendRate: number;
  };
  dataTypes: DataType[];
  height?: number;
  loading: boolean;
  setTimeframe: React.Dispatch<SetStateAction<string>>;
  timeframe: string;
  timeframes: string[];
  width?: number;
  xKey: string;
  yKey1: string;
  yKey2: string;
  yKey3: string;
};

export default function AreaChartComponent({
  data,
  currentValues,
  dataTypes,
  height,
  loading,
  setTimeframe,
  timeframe,
  timeframes,
  width,
  xKey,
  yKey1,
  yKey2,
  yKey3,
}: StepLineChartProps): JSX.Element {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const isDataEmpty = !data;
  data = isDataEmpty ? getMockChartData() : data;

  const yAxisMargin = useMemo(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (ctx) {
      ctx.font = '12px "Manrope"';
    }
    return (
      data?.reduce((max, entry) => {
        const width = ctx?.measureText(`$${formatNumber(entry[yKey1])}`).width ?? 0;
        return width > max ? width : max;
      }, 0) + 18
    );
  }, [data, yKey1]);

  const keyLegendMap: { [key: string]: string } = {
    spendRate: "Spend Rate",
    sellRate: "Sell Rate",
    buyRate: "Buy Rate",
  };

  const CustomTooltip = (props: {
    payload?: { payload?: { [key: string]: number } }[];
  }): JSX.Element => {
    const values = props.payload && props.payload[0]?.payload;
    if (!values) return <></>;
    return (
      <Styled.TooltipContainer>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "green" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey1]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>${formatNumber(values[yKey1])}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "blue" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey2]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>${formatNumber(values[yKey2])}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "red" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey3]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>${formatNumber(values[yKey3])}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <Styled.TooltipFooterSep />
        <Styled.TooltipItem>
          <Styled.TooltipItemKey>{capitalize(xKey)}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>{values[xKey].toFixed(0)}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
      </Styled.TooltipContainer>
    );
  };

  const CustomReferenceLabel = (): JSX.Element => {
    return (
      <Styled.TooltipContainer>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "green" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey1]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>
            ${formatNumber(currentValues.spendRate)}
          </Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "blue" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey2]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>${formatNumber(currentValues.buyRate)}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <Styled.TooltipItem>
          <Styled.TooltipItemLegend style={{ background: "red" }} />
          <Styled.TooltipItemKey>{keyLegendMap[yKey3]}:</Styled.TooltipItemKey>
          <Styled.TooltipItemValue>${formatNumber(currentValues.sellRate)}</Styled.TooltipItemValue>
        </Styled.TooltipItem>
        <div>
          {capitalize(xKey)}: {currentValues.supply.toFixed(0)}
        </div>
      </Styled.TooltipContainer>
    );
  };

  return (
    <div>
      <ReactTooltip id="chart-information-tooltip" place={"top"} style={{ zIndex: 999 }} />
      <Styled.TopSection>
        <Styled.DataTypes>
          {dataTypes.map((dataType, i) => (
            <Styled.DataType key={`${dataType.value}-${i}`}>
              <Styled.DataValueSection>
                <Styled.Value>
                  <>
                    {dataType.label !== "Supply" && "$"}
                    {formatNumber(dataType.value)}
                  </>
                </Styled.Value>
                {dataType.change >= 0 ? (
                  <Styled.Change isPositive={true}>+{formatNumber(dataType.change)}%</Styled.Change>
                ) : (
                  <Styled.Change isPositive={false}>
                    -{formatNumber(dataType.change)}%
                  </Styled.Change>
                )}
              </Styled.DataValueSection>
              <Styled.DataLabel>
                {dataType.legendColor && (
                  <Styled.LegendColor style={{ background: dataType.legendColor }} />
                )}
                <div>{dataType.label}</div>
                <MuiTooltip title={dataType.tooltip}>
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined fontSize="small" />
                  </IconButton>
                </MuiTooltip>
              </Styled.DataLabel>
            </Styled.DataType>
          ))}
        </Styled.DataTypes>
        {sm && (
          <Styled.Timeframes>
            {timeframes.map((frame, i) => (
              <div
                key={`${frame}-${i}`}
                onClick={() => setTimeframe(frame)}
                style={{
                  ...(frame === timeframe ? theme.typography.ui_text6 : theme.typography.ui_sm),
                  color: frame === timeframe ? theme.palette.glass900 : theme.palette.glass400,
                }}
              >
                {frame}
              </div>
            ))}
          </Styled.Timeframes>
        )}
      </Styled.TopSection>
      <div
        style={{
          height: `${height}px`,
          width: width ? `${width}px` : "100%",
        }}
      >
        {loading && (
          <Styled.ChartOverlay>
            <Styled.OverlayContent>
              <img alt="Logo" src={logo} />
              <div>Loading...</div>
            </Styled.OverlayContent>
          </Styled.ChartOverlay>
        )}
        {isDataEmpty && !loading && (
          <Styled.ChartOverlay>
            <Styled.OverlayContent>
              <Styled.Title>Not enough data</Styled.Title>
              <Styled.Description>There is no data to display on this chart</Styled.Description>
            </Styled.OverlayContent>
          </Styled.ChartOverlay>
        )}
        <AutoSizer>
          {({ width }) => (
            <LineChart
              data={data}
              height={height}
              margin={{ left: 8, bottom: 10 }}
              // style={{marginBottom: '10px'}}
              style={{ opacity: loading ? 0.4 : 1 }}
              width={width}
            >
              <CartesianGrid stroke={theme.palette.glass200} />
              <Line type="basis" dataKey={yKey1} dot={false} stroke={theme.palette.green400} />
              <Line type="basis" dataKey={yKey2} dot={false} stroke={theme.palette.electric400} />
              <Line type="basis" dataKey={yKey3} dot={false} stroke={theme.palette.red400} />
              <ReferenceLine
                x={Number(currentValues.supply.toFixed(2))}
                type="basis"
                stroke="black"
                label={<CustomReferenceLabel />}
              />
              <Tooltip content={<CustomTooltip />} />
              <XAxis
                dataKey={xKey}
                minTickGap={50}
                stroke={theme.palette.glass600}
                style={{
                  ...theme.typography.ui_xs,
                  color: theme.palette.glass600,
                }}
                tickFormatter={val => formatSupplyTick(val)}
                tickLine={false}
                // label={{
                //   value: 'Supply',
                //   position: 'bottom',
                //   offset: 0
                // }}
              />
              <YAxis
                dataKey={yKey2}
                stroke={theme.palette.glass600}
                style={{
                  ...theme.typography.ui_xs,
                  color: theme.palette.glass600,
                }}
                tickFormatter={val => `$${formatNumber(val)}`}
                tickLine={false}
                width={yAxisMargin}
              />
            </LineChart>
          )}
        </AutoSizer>
      </div>
      {!sm && (
        <Styled.Timeframes>
          {timeframes.map((frame, i) => (
            <div
              key={`lg-${frame}-${i}`}
              onClick={() => setTimeframe(frame)}
              style={{
                ...(frame === timeframe ? theme.typography.ui_text6 : theme.typography.ui_sm),
                color: frame === timeframe ? theme.palette.glass900 : theme.palette.glass400,
              }}
            >
              {frame}
            </div>
          ))}
        </Styled.Timeframes>
      )}
    </div>
  );
}
