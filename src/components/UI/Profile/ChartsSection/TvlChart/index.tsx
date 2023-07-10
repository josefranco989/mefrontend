import { useState, useMemo } from "react";
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";
import AutoSizer from "react-virtualized-auto-sizer";
import theme from "styles/theme/theme";
import { formatNumber, formatTickDate } from "utilities/helpers";
import { SetStateAction } from "react";
import moment from "moment";
import { capitalize } from "lodash";
import { useMediaQuery, Tooltip as MuiTooltip, IconButton } from "@mui/material";
import { breakpoints } from "styles/theme";
import {
  Change,
  ChartOverlay,
  DataLabel,
  DataTypes,
  DataValueSection,
  OverlayContent,
  OverlayDescription,
  OverlayTitle,
  TimeFrames,
  TopSection,
  Value,
} from "./styles";
import { InfoOutlined } from "@mui/icons-material";
import { fetchTokenHistory } from "hooks/useTokenHistory";

type DataType = {
  change: number;
  value: number;
  label: string;
  tooltip: string;
};

type StepLineChartProps = {
  // TODO: Add type for data
  firstLoadData: any[] | undefined;
  dataTypes: DataType[];
  height?: number;
  metoken?: any;
  setTimeframe: React.Dispatch<SetStateAction<string>>;
  timeframe: string;
  timeframes: string[];
  width?: number;
  xKey: string;
  yKey: string;
};

const StepLineChart = ({
  // data,
  firstLoadData,
  metoken,
  height,
  width,
  xKey,
  yKey,
  dataTypes,
  timeframes,
  timeframe,
  setTimeframe,
}: StepLineChartProps) => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [data, setData] = useState<any>(firstLoadData);
  const [loading, setLoading] = useState(false);

  const isDataEmpty = !data;

  const yAxisMargin = useMemo(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (ctx) {
      ctx.font = '12px "Manrope"';
    }
    return (
      data?.reduce((max: number, entry: any) => {
        const width = ctx?.measureText(`$${formatNumber(entry[yKey])}`).width ?? 0;
        return width > max ? width : max;
      }, 0) + 18
    );
  }, [data, yKey]);

  const handleChangeTimeframe = async (frame: string) => {
    setLoading(true);
    setTimeframe(frame);
    const { data } = await fetchTokenHistory({
      refresh: 0,
      limit: 1000,
      timeframe: frame,
      metoken,
    });
    setData(data?.candles);
    setLoading(false);
  };

  const CustomTooltip = (props: {
    payload?: { payload?: { [key: string]: number } }[];
  }): JSX.Element => {
    const values = props.payload && props.payload[0]?.payload;
    if (!values) return <></>;
    return (
      <div
        style={{
          background: theme.palette.glass0,
          border: `1px solid ${theme.palette.glass300}`,
          borderRadius: "8px",
          padding: "8px",
        }}
      >
        <div>
          {capitalize(yKey)}: ${formatNumber(values[yKey])}
        </div>
        <div>
          {capitalize(xKey)}: {moment(values[xKey].toString()).format("MMM Do YYYY")}
        </div>
      </div>
    );
  };

  return (
    <div>
      <TopSection>
        <DataTypes>
          {dataTypes.map((dataType, i) => (
            <div key={`${dataType.value}-${i}`}>
              <DataValueSection>
                <Value>${formatNumber(dataType.value)}</Value>
                <Change>+{formatNumber(dataType.change)}%</Change>
              </DataValueSection>
              <DataLabel>
                <div>{dataType.label}</div>
                <MuiTooltip title={dataType.tooltip}>
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined fontSize="small" />
                  </IconButton>
                </MuiTooltip>
              </DataLabel>
            </div>
          ))}
        </DataTypes>

        {sm && (
          <TimeFrames>
            {timeframes.map((frame, i) => (
              <div
                key={`${frame}-${i}`}
                onClick={() => handleChangeTimeframe(frame)}
                style={{
                  ...(frame === timeframe ? theme.typography.ui_text6 : theme.typography.ui_sm),
                  color: frame === timeframe ? theme.palette.glass900 : theme.palette.glass400,
                }}
              >
                {frame}
              </div>
            ))}
          </TimeFrames>
        )}
      </TopSection>

      <div
        style={{
          height: `${height}px`,
          width: width ? `${width}px` : "100%",
          position: "relative",
        }}
      >
        {loading && (
          <ChartOverlay>
            <OverlayContent>
              <img alt="Logo" src={"/images/logos/me.svg"} />
              <div>Loading...</div>
            </OverlayContent>
          </ChartOverlay>
        )}

        {isDataEmpty && !loading && (
          <ChartOverlay>
            <OverlayContent>
              <OverlayTitle>Not enough data</OverlayTitle>
              <OverlayDescription>There is no data to display on this chart</OverlayDescription>
            </OverlayContent>
          </ChartOverlay>
        )}

        <AutoSizer>
          {({ width }) => (
            <LineChart
              data={data}
              height={height}
              margin={{ left: 8 }}
              style={{ opacity: 1 }}
              width={width}
            >
              <CartesianGrid stroke={theme.palette.glass200} />
              <Line type="step" dataKey={yKey} dot={false} stroke={theme.palette.electric400} />
              <Tooltip content={<CustomTooltip />} />
              <XAxis
                dataKey={xKey}
                minTickGap={50}
                stroke={theme.palette.glass600}
                style={{
                  ...theme.typography.ui_xs,
                  color: theme.palette.glass600,
                }}
                tickFormatter={val => formatTickDate(val, timeframe)}
                tickLine={false}
              />
              <YAxis
                dataKey={yKey}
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
        <TimeFrames>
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
        </TimeFrames>
      )}
    </div>
  );
};

export default StepLineChart;
