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
import { TokenSwap } from "components/TokenSwap";
import { Divider, useMediaQuery } from "@mui/material";
// Test Data
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";
import { fetchSelfIdProfile } from "hooks/useSelfIdProfile";
// import StepLineChart from "components/Charts";
import dynamic from "next/dynamic";
import ServicesComponent from "components/UI/Profile/ServicesSection";
import { fetchOrbisProfile } from "hooks/useOrbisProfile";
import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next/types";
import { fetchUsers } from "api/users";

const StepLineChart = dynamic(() => import("../../components/Charts/index"), {
  ssr: false,
});

const TIMEFRAMES = ["24HR", "1W", "1M", "1Y", "ALL"];

const Profile = (props: any) => {
  const router = useRouter();
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);
  const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;

  const [timeframe, setTimeframe] = useState(TIMEFRAMES[1]);

  const { meToken, data, selfIdProfile, orbisProfile } = props;

  if (!id) return;

  return (
    <MainLayout>
      <ProfilePageContainer>
        <ProfilePageContainerLeft>
          <ProfileContainer token={meToken} profile={selfIdProfile} id={id} />
          {!sm && (
            <ProfilePageTokenSwapContainer>
              <TokenSwap
                metoken={{
                  ...meToken,
                  image: orbisProfile ? orbisProfile.pfp : selfIdProfile.image.original.src,
                  ownerAddress: id,
                }}
              />
            </ProfilePageTokenSwapContainer>
          )}

          <Divider style={{ marginBlock: "52px 40px" }} />

          <ServicesComponent profileAddress={id} metoken={meToken} orbisProfile={orbisProfile} />

          <Divider style={{ marginBlock: "52px 40px" }} />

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
              <TokenSwap
                metoken={{
                  ...meToken,
                  image: orbisProfile ? orbisProfile.pfp : selfIdProfile.image.original.src,
                }}
              />
            </ProfilePageTokenSwapContainer>
          )}
        </ProfilePageContainerRight>
      </ProfilePageContainer>
    </MainLayout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const meTokensList = await fetchUsers(500, 0);
  const parsedPaths = meTokensList.reduce<{ params: { id: string } }[]>((acc, curr) => {
    if (!curr.attributes?.hasMigrated) return acc;
    // if (curr.publicProfile.metoken.address !== "0x791deaa46a54ab16939b889c74e4cccbb4ab095d")
    //   return acc;
    if (curr.address !== "0x791deaa46a54ab16939b889c74e4cccbb4ab095d") return acc;
    return [...acc, { params: { id: curr.address.toLowerCase() } }];
  }, []);
  console.log(parsedPaths);
  // const parsedPaths = meTokensList.map(item => {
  //   return {
  //     params: { id: item.address.toLowerCase() },
  //   };
  // });

  return {
    paths: parsedPaths,
    fallback: true, // false or "blocking"
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id as string;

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
  // const parsedSelfIdProfile = JSON.parse(JSON.stringify(selfIdProfile));

  const { orbisProfile } = await fetchOrbisProfile(id);
  // const parsedOrbisProfile = JSON.parse(JSON.stringify(orbisProfile));
  return {
    props: {
      // FIXME: Serializing props
      // To check on daily - How to solve it.
      meToken: parsedMeToken,
      data: parsedData,
      error: error,
      selfIdProfile: selfIdProfile?.selfIdProfile,
      orbisProfile,
      revalidate: 300,
    },
  };
};

// export async function getServerSideProps(context: any) {
//   // Fetch User ID from browser
//   const { id } = context.query;

//   // loading meToken for visitors
//   const meToken = await getMetoken(id);
//   const parsedMeToken = JSON.parse(JSON.stringify(meToken));

//   const refresh = 0;
//   const limit = 1000;
//   const timeframe = "1W";

//   const { data, error } = await fetchTokenHistory({
//     refresh,
//     limit,
//     timeframe,
//     metoken: parsedMeToken,
//   });
//   const parsedData = JSON.parse(JSON.stringify(data));

//   const refreshCount = 0;

//   const selfIdProfile = await fetchSelfIdProfile(id, refreshCount);
//   const parsedSelfIdProfile = JSON.parse(JSON.stringify(selfIdProfile));

//   const { orbisProfile } = await fetchOrbisProfile(id);
//   const parsedOrbisProfile = JSON.parse(JSON.stringify(orbisProfile));

//   return {
//     props: {
//       // FIXME: Serializing props
//       // To check on daily - How to solve it.
//       meToken: parsedMeToken,
//       data: parsedData,
//       error: error,
//       selfIdProfile: selfIdProfile?.selfIdProfile,
//       orbisProfile,
//     },
//   };

//   return {
//     props: {
//       // FIXME: Serializing props
//       // To check on daily - How to solve it.
//       meToken: parsedMeToken,
//       data: parsedData,
//       error: error,
//       selfIdProfile: selfIdProfile?.selfIdProfile,
//       orbisProfile,
//     },
//   };
// }

export default Profile;
