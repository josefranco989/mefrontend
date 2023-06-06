import { styled } from "@mui/material";
import { breakpoints } from "styles/theme";

export const LabelContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
}));

export const LabelInnerContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  gap: "8px",
}));

export const Label = styled("label")(({ theme }) => ({
  ...theme.typography.ui_text6,
  alignItems: "center",
  color: theme.palette.glass800,
  display: "flex",
  gap: "8px",
}));

export const AvatarContainer = styled("div")(({ theme }) => ({
  width: "100px",
  height: "100px",
  background: "#F8FAFC",
  border: "2px solid #E4EAF1",
  borderRadius: "50%",
  position: "relative",

  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",

  "& > img": {
    borderRadius: "50%",
    width: "100px",
    height: "100px",
    position: "absolute",

    "&.upload": {
      width: "52px",
      height: "52px",
    },
  },
}));

export const Avatar = styled("img")(({ theme }) => ({}));

export const Banner = styled("img")(({ theme }) => ({}));

export const Upload = styled("img")(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.7)",
  borderRadius: "50%",
}));

export const BannerContainer = styled("div")(({ theme }) => ({
  width: "100%",
  height: "104px",
  background: "#F8FAFC",
  border: "2px solid #E4EAF1",
  borderRadius: "8px",
  position: "relative",

  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",

  "& > img": {
    width: "100%",
    height: "100%",
    position: "absolute",
    objectFit: "cover",

    "&.upload": {
      width: "52px",
      height: "52px",
    },
  },
}));
