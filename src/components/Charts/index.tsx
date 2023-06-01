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
  DataLabel,
  DataTypes,
  DataValueSection,
  TimeFrames,
  TopSection,
  Value,
} from "./styles";
import { InfoOutlined } from "@mui/icons-material";

type DataType = {
  change: number;
  value: number;
  label: string;
  tooltip: string;
};

type StepLineChartProps = {
  // TODO: Add type for data
  data: any[] | undefined;
  dataTypes: DataType[];
  height?: number;
  // loading: boolean;
  setTimeframe: React.Dispatch<SetStateAction<string>>;
  timeframe: string;
  timeframes: string[];
  // width?: number;
  xKey: string;
  yKey: string;
};

const StepLineChart = ({
  data,
  height,
  xKey,
  yKey,
  dataTypes,
  timeframes,
  timeframe,
  setTimeframe,
}: StepLineChartProps) => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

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
      </TopSection>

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
              width={0}
            />
          </LineChart>
        )}
      </AutoSizer>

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
