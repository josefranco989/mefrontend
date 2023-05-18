import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

interface DiscoverCardContentTopLeftProps {
  tokenCreator?: string;
  tokenSymbol?: string;
}

export const DiscoverCardContentTopLeft = ({
  tokenCreator,
  tokenSymbol,
}: DiscoverCardContentTopLeftProps) => {
  return (
    <div>
      <Typography
        variant="ui_text5"
        color="glass800"
        sx={{
          display: "flex",
          gap: "4px",
        }}
      >
        {tokenCreator}
      </Typography>
      <Typography variant="ui_xs" color="glass600" sx={{ marginTop: "8px" }}>
        ${tokenSymbol}
      </Typography>
    </div>
  );
};
