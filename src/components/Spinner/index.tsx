import { Box, CircularProgress } from "@mui/material";
import { CSSProperties, FC } from "react";
import theme from "styles/theme/theme";

interface SpinnerProps {
  style?: CSSProperties;
}

export const Spinner: FC<SpinnerProps> = ({ style }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pt: 6,
        pl: 6,
        pr: 6,
        ...style,
      }}
    >
      <CircularProgress sx={{ color: theme.palette.glass400 }} />
    </Box>
  );
};
