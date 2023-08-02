import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";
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
      <Box sx={{ display: "flex", gap: "6px" }}>
        <Typography variant="ui_text5">${formatNumber(tvl || "0")}</Typography>
        <Typography
          variant="ui_text5"
          color={tvlChange >= 0 ? theme.palette.green400 : theme.palette.red400}
        >
          {tvlChange >= 0 ? "+" : "-"}
          {formatNumber(tvlChange, 0)}%
        </Typography>
      </Box>
      <Typography variant="ui_xs" sx={{ marginTop: "8px" }}>
        TVL
      </Typography>
    </DiscoverCardContentTopRightContainer>
  );
};

export default DiscoverCardContentTopRight;
