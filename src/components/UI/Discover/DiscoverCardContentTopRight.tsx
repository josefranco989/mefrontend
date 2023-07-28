import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";
import { formatNumber } from "utilities/helpers";
import theme from "styles/theme/theme";

interface DiscoverCardContentTopRightProps {
  tvl?: string;
  tvlChange?: number;
}

const DiscoverCardContentTopRightContainer = styled("div")(({}) => ({
  alignItems: "flex-end",
  display: "flex",
  flexDirection: "column",
}));

const DiscoverCardContentTopRight = ({ tvl, tvlChange = 0 }: DiscoverCardContentTopRightProps) => {
  return (
    <DiscoverCardContentTopRightContainer>
      <>
        <Typography
          variant="ui_text5"
          sx={{
            display: "flex",
            gap: "4px",
          }}
        >
          ${formatNumber(tvl || "0")}
        </Typography>
        <Typography
          variant="ui_text5"
          color={tvlChange >= 0 ? theme.palette.green400 : theme.palette.red400}
          sx={{
            display: "flex",
            gap: "4px",
          }}
        >
          {tvlChange >= 0 ? "+" : "-"} {formatNumber(tvlChange)}%
        </Typography>
      </>
      <Typography variant="ui_xs" sx={{ marginTop: "8px" }}>
        TVL
      </Typography>
    </DiscoverCardContentTopRightContainer>
  );
};

export default DiscoverCardContentTopRight;
