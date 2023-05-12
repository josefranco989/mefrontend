import { useState } from "react";
import MainLayout from "components/Layouts/MainLayout";
import { useRouter } from "next/router";
import { breakpoints } from "styles/theme";
import {
  ProfilePageContainer,
  ProfilePageContainerLeft,
  ProfilePageContainerRight,
  ProfilePageTokenSwapContainer,
  ChartSection,
} from "components/UI/Profile/styles";
import ProfileContainer from "components/UI/Profile/ProfileContainer";
import TokenSwap from "components/TokenSwap";
import { Divider, useMediaQuery } from "@mui/material";
// Test Data
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";
import { fetchSelfIdProfile } from "hooks/useSelfIdProfile";
// import StepLineChart from "components/Charts";
import dynamic from "next/dynamic";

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

const StepLineChart = dynamic(() => import("../../components/Charts/index"), {
  ssr: false,
});

const TIMEFRAMES = ["24HR", "1W", "1M", "1Y", "ALL"];

const Profile = (props: any) => {
  const router = useRouter();

  const [timeframe, setTimeframe] = useState(TIMEFRAMES[1]);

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

          <Divider style={{ marginBlock: "40px" }} />

          <ChartSection>
            <StepLineChart
              data={data.candles}
              height={250}
              xKey="date"
              yKey="tvl"
              setTimeframe={setTimeframe}
              timeframe={timeframe}
              timeframes={TIMEFRAMES}
              dataTypes={[
                {
                  change: data.latestState?.tvl?.change,
                  label: "Total Value Locked (TVL)",
                  tooltip: "The total amount of collateral backing the meToken",
                  value: Number("100"),
                },
                {
                  change: data.latestState?.currentRate?.change,
                  label: "Token Price",
                  tooltip: "The current price of a meToken",
                  value: 100,
                },
              ]}
            />
          </ChartSection>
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
