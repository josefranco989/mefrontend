import { Typography, TypographyProps } from "@mui/material";
import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";

const ProfileBioContainer = styled("div")(({ theme }) => ({
  margin: "24px auto 24px auto",
  maxWidth: "343px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    margin: "24px 0 0 0",
    maxWidth: "450px",
  },
}));

const ProfileBio = ({ bio }: { bio: string | undefined }) => {
  return (
    <ProfileBioContainer>
      <Typography variant="ui_base" color="glass600">
        {bio}
      </Typography>
    </ProfileBioContainer>
  );
};

export default ProfileBio;
