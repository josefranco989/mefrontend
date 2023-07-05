import { Typography, TypographyProps, styled } from "@mui/material";

export const MigrationBoxContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  gap: "13px",
  marginTop: "40px",
}));

export const MigrationBoxInterface = styled("div")(({}) => ({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
  marginBottom: "13px",
  "& > a": {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    marginLeft: "4px",
  },
}));

export const MigrationBoxHeader = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.ui_text3,
}));

export const MigrationBoxDescription = styled(Typography)<TypographyProps>(({ theme }) => ({
  ...theme.typography.p_base,
}));
