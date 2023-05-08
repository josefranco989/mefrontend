import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";
import { formatNumber } from "utilities/helpers";

interface DiscoverCardContentTopRightProps {
  tokenTVL?: string;
}

const DiscoverCardContentTopRightContainer = styled("div")(({ theme }) => ({
  alignItems: "flex-end",
  display: "flex",
  flexDirection: "column",
}));

const DiscoverCardContentTopRight = ({ tokenTVL }: DiscoverCardContentTopRightProps) => {
  return (
    <DiscoverCardContentTopRightContainer>
      <Typography
        variant="text5"
        sx={{
          display: "flex",
          gap: "4px",
        }}
      >
        ${formatNumber(tokenTVL || 0)}
      </Typography>
      <Typography variant="xs" sx={{ marginTop: "8px" }}>
        TVL
      </Typography>
    </DiscoverCardContentTopRightContainer>
  );
};

export default DiscoverCardContentTopRight;
