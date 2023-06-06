import { Box, CircularProgress } from "@mui/material";
import theme from "styles/theme/theme";

export const Spinner = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pt: 6,
        pl: 6,
        pr: 6,
      }}
    >
      <CircularProgress sx={{ color: theme.palette.glass400 }} />
    </Box>
  );
};
