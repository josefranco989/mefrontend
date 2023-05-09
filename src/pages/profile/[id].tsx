import { useEffect } from "react";
import MainLayout from "components/Layouts/MainLayout";
import { useRouter } from "next/router";
import { breakpoints } from "styles/theme";
import {
  ProfilePageContainer,
  ProfilePageContainerLeft,
  ProfilePageContainerRight,
  ProfilePageTokenSwapContainer,
} from "components/UI/Profile/styles";
import ProfileContainer from "components/UI/Profile/ProfileContainer";
import TokenSwap from "components/TokenSwap";
import { useMediaQuery } from "@mui/material";
import ProfileSkeleton from "components/UI/Profile/ProfileSkeleton";
// Test Data
import selfIdProfile from "../../components/selfIdProfile.json";
import metoken from "../../components/profileMeToken.json";
import { useAuth } from "contexts/Auth";
import { useTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";

const Profile = (props: any) => {
  const router = useRouter();
  const { id } = router.query;

  const { myMeToken } = props;

  console.log("PROFILE DATA: ", myMeToken);

  const isConnecting = false;
  const isLoadingProfile = false;

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  console.log(">> Profile from: ", id);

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

export async function getServerSideProps(context: any) {
  console.log("Rendering inside getServerSideProps");

  // Fetch User ID from browser
  const { id } = context.query;

  const meToken = await getMetoken(id,);

  console.log(">>>> FROM SERVER: ", meToken);

  return {
    props: {
      // FIXME: Fix that technique
      meToken: JSON.parse(JSON.stringify(meToken)),
    }, // will be passed to the page component as props
  };
  
}

export default Profile;
