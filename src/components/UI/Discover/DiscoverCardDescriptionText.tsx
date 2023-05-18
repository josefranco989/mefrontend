import { styled } from "@mui/material/styles";
import { Typography, TypographyProps } from "@mui/material";

interface DiscoverCardDescriptionTextProps {
  descriptionText: string;
}

const DiscoverCardDescriptionContainer = styled("div")(({ theme }) => ({
  position: "relative",
}));

const DiscoverCardDescriptionTextContainer = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: theme.palette.glass600,
  marginTop: "24px",
  maxWidth: "316px",
  display: "-webkit-box",
  "-webkit-line-clamp": 3,
  "-webkit-box-orient": "vertical",
  overflow: "hidden",
}));

export const DiscoverCardDescriptionText = ({
  descriptionText,
}: DiscoverCardDescriptionTextProps) => {
  return (
    <DiscoverCardDescriptionContainer>
      <DiscoverCardDescriptionTextContainer variant="ui_sm">
        {descriptionText}
      </DiscoverCardDescriptionTextContainer>
    </DiscoverCardDescriptionContainer>
  );
};
