import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

interface DiscoverCardContentTopRightProps {
  tokenTVL: string;
}

const DiscoverCardContentTopRightContainer = styled("div")(({ theme }) => ({
  alignItems: "flex-end",
  display: "flex",
  flexDirection: "column",
}));

export const DiscoverCardContentTopRight = ({ tokenTVL }: DiscoverCardContentTopRightProps) => {
  return (
    <DiscoverCardContentTopRightContainer>
      <Typography
        variant="text5"
        sx={{
          display: "flex",
          gap: "4px",
        }}
      >
        ${tokenTVL}
      </Typography>
      <Typography variant="xs" sx={{ marginTop: "8px" }}>
        TVL
      </Typography>
    </DiscoverCardContentTopRightContainer>
  );
};
