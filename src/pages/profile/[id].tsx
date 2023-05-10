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
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";

type FetchTokenHistoryResponse =
  | {
      data: {
        candles?: any[];
        latestState?: {
          currentRate?: { change: number; current: any };
          sellRate?: { change: number; current: any };
          tvl?: { change: number; current: any };
        };
      };
      error: boolean;
    }
  | {
      data: { candles?: any; latestState?: any };
      error: boolean;
    }
  | {
      data?: any;
      error?: boolean;
    };

const Profile = (props: any) => {
  const router = useRouter();
  const { id } = router.query;

  const { meToken, data } = props;

  console.log("PROFILE DATA: ", meToken);
  console.log("CANDLES DATA: ", data);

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
            // profile={selfIdProfile}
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

  // loading meToken for visitors
  const meToken = await getMetoken(id);
  const parsedMeToken = JSON.parse(JSON.stringify(meToken));

  const refresh = 0;
  const limit = 1000;
  const timeframe = "1W";

  const { data, error } = await fetchTokenHistory({
    refresh,
    limit,
    timeframe,
    metoken: parsedMeToken,
  });

  const parsedData = JSON.parse(JSON.stringify(data));

  return {
    props: {
      // FIXME: Serializing props
      // To check on daily - How to solve it.
      meToken: parsedMeToken,
      data: parsedData,
      error: error,
    },
  };
}

export default Profile;
