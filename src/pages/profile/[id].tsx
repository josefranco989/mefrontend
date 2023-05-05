import MainLayout from "components/Layouts/MainLayout";
import { useRouter } from "next/router";
import { styled } from "@mui/material/styles";
import { breakpoints } from "styles/theme";
import ProfileContainer from "components/UI/Profile/ProfileContainer";
import TokenSwap from "components/TokenSwap";
import { useMediaQuery } from "@mui/material";
import ProfileSkeleton from "components/UI/Profile/ProfileSkeleton";
// Test Data
import selfIdProfile from "../../components/selfIdProfile.json";
import metoken from "../../components/profileMeToken.json";

const ProfilePageContainer = styled("div")(({ theme }) => ({
  alignItems: "flex-start",
  display: "flex",
  flexDirection: "column",
  gap: "64px",
  marginBottom: "40px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    marginTop: "40px",
  },
}));

const ProfilePageContainerLeft = styled("div")(({ theme }) => ({
  width: "100%",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    width: "95%",
  },
  [`@media (min-width: ${breakpoints.lg}px)`]: {
    width: "60%",
  },
}));

const ProfilePageContainerRight = styled("div")(({ theme }) => ({
  display: "none",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    display: "initial",
    position: "sticky",
    top: "120px",
  },
}));

const ProfilePageTokenSwapContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column-reverse",
  gap: "40px",
  marginBlock: "40px",
  paddingInline: "16px",
  width: "100%",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "column",
    gap: "24px",
    margin: "0",
    paddingInline: "0px",
    width: "373px",
  },
}));

const Profile = () => {
  const router = useRouter();
  const { id } = router.query;

  const isConnecting = false;
  const isLoadingProfile = false;

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <MainLayout>
      {!isConnecting && !isLoadingProfile ? (
        <ProfilePageContainer>
          <ProfilePageContainerLeft>
            {/* <ProfileContainer
              token={metoken}
              profile={selfIdProfile}
            /> */}
            {!sm && (
              <ProfilePageTokenSwapContainer>
                <TokenSwap />
              </ProfilePageTokenSwapContainer>
            )}
          </ProfilePageContainerLeft>

          <ProfilePageContainerRight>
            {sm && (
              <ProfilePageTokenSwapContainer>
                <TokenSwap />
              </ProfilePageTokenSwapContainer>
            )}
          </ProfilePageContainerRight>
        </ProfilePageContainer>
      ) : (
        <ProfileSkeleton />
      )}
    </MainLayout>
  );
};

export default Profile;
