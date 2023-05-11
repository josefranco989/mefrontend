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
// Test Data
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";
import { fetchSelfIdProfile } from "hooks/useSelfIdProfile";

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

  const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;

  const { meToken, data, selfIdProfile } = props;

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  if (!id) return;

  return (
    <MainLayout>
      <ProfilePageContainer>
        <ProfilePageContainerLeft>
          <ProfileContainer token={meToken} profile={selfIdProfile} id={id} />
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

  const refreshCount = 0;

  const selfIdProfile = await fetchSelfIdProfile(id, refreshCount);
  const parsedSelfIdProfile = JSON.parse(JSON.stringify(selfIdProfile));

  console.log("FROM VIEW: ", selfIdProfile);

  return {
    props: {
      // FIXME: Serializing props
      // To check on daily - How to solve it.
      meToken: parsedMeToken,
      data: parsedData,
      error: error,
      selfIdProfile: parsedSelfIdProfile.selfIdProfile,
    },
  };
}

export default Profile;
