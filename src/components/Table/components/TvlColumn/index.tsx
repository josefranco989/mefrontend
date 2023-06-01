import { formatNumber } from "utilities/helpers";
import theme from "styles/theme/theme";
import { Typography, styled } from "@mui/material";

const ColumnWrapper = styled("div")(() => ({
  display: "flex",
  gap: "4px",
}));

type TVLColumnProps = {
  change: number;
  tvl: number;
};

export default function TVLColumn({ change, tvl }: TVLColumnProps): JSX.Element {
  return (
    <ColumnWrapper>
      <Typography variant="ui_text5" color={theme.palette.glass900}>
        ${formatNumber(tvl)}
      </Typography>
      <Typography
        variant="ui_text5"
        style={{
          color: change >= 0 ? theme.palette.green400 : theme.palette.red400,
        }}
      >
        {change >= 0 ? "+" : "-"}
        {formatNumber(change)}%
      </Typography>
    </ColumnWrapper>
  );
}
