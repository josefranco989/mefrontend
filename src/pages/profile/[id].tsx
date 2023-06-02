import { useMemo, useState } from "react";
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
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";
import dynamic from "next/dynamic";
import ServicesComponent from "components/UI/Profile/ServicesSection";
import { GetStaticPaths, GetStaticProps } from "next/types";
import { fetchUsers, getMigrationStatus, getPublicProfile } from "api/users";
import { getMetokens } from "graphql/getMetokens";
import { MeToken2 } from "web3/types";
import { IOrbisProfile } from "utilities/types";
import { formatCurrency, getOrbisProfileByAddress } from "utilities/helpers";
import { IMetokenDetails } from "utilities/types/metoken";
import { BigNumber } from "ethers";
import { CommunitySection } from "components/UI/Profile/CommunitySection";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;

const StepLineChart = dynamic(() => import("../../components/Charts/index"), {
  ssr: false,
});

const TIMEFRAMES = ["24HR", "1W", "1M", "1Y", "ALL"];

interface ProfileProps {
  meToken: IMetokenDetails | null;
  data: any;
  error: string;
  profile: IOrbisProfile | null;
}

const Profile = (props: ProfileProps) => {
  const router = useRouter();
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);
  const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;

  const [timeframe, setTimeframe] = useState(TIMEFRAMES[1]);

  const { meToken, data, profile } = props;

  const [tokenPrice, tvl] = useMemo(() => {
    if (!meToken) return [0, 0];
    const { symbol, balancePooled, balanceLocked, supply } = meToken;

    const numBalancePooled = formatCurrency(balancePooled, symbol);
    const numSupply = formatCurrency(supply, symbol);
    const tokenPrice = Number(numBalancePooled) / 0.5 / Number(numSupply);

    const tvl = BigNumber.from(balancePooled).add(BigNumber.from(balanceLocked));
    const formattedTvl = formatCurrency(tvl.toString(), symbol);

    return [tokenPrice, Number(formattedTvl)];
  }, [meToken]);

  if (!id) return;

  return (
    <MainLayout>
      <ProfilePageContainer>
        <ProfilePageContainerLeft>
          <ProfileContainer token={meToken} profile={profile} id={id} />
          {!sm && meToken && (
            <ProfilePageTokenSwapContainer>
              <TokenSwap metoken={{ ...meToken, image: profile?.pfp }} />
            </ProfilePageTokenSwapContainer>
          )}
          <Divider style={{ marginBlock: "52px 40px" }} />
          <ServicesComponent profileAddress={id} metoken={meToken} orbisProfile={profile} />
          {/* <div>
            <ChartSection>
              <StepLineChart
                firstLoadData={data.candles}
                metoken={meToken}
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
                    value: tvl,
                  },
                  {
                    change: data.latestState?.currentRate?.change,
                    label: "Token Price",
                    tooltip: "The current price of a meToken",
                    value: tokenPrice,
                  },
                ]}
              />
            </ChartSection>
          </div> */}

          <ChartSection>
            <StepLineChart
              firstLoadData={data.candles}
              metoken={meToken}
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
                  value: tvl,
                },
                {
                  change: data.latestState?.currentRate?.change,
                  label: "Token Price",
                  tooltip: "The current price of a meToken",
                  value: tokenPrice,
                },
              ]}
            />
          </ChartSection>

          <Divider style={{ marginBlock: "52px 40px" }} />

          <div>
            <CommunitySection metoken={meToken} tokenPrice={tokenPrice} ownerAddress={id} />
          </div>
        </ProfilePageContainerLeft>
        <ProfilePageContainerRight>
          {sm && meToken && (
            <ProfilePageTokenSwapContainer>
              <TokenSwap metoken={{ ...meToken, image: profile?.pfp }} />
            </ProfilePageTokenSwapContainer>
          )}
        </ProfilePageContainerRight>
      </ProfilePageContainer>
    </MainLayout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const meTokensList = await fetchUsers(500, 0);
  const ownerAddresses = meTokensList.map(user => user.address || "");

  const subgraphTokens = await getMetokens(+chainId, 1000, "WEEK", ownerAddresses);
  const subgraphTokenMap = new Map<string, MeToken2>(
    subgraphTokens.meTokens.map(token => [token.owner.id, token]),
  );

  const parsedPaths = meTokensList.reduce<{ params: { id: string } }[]>((acc, curr) => {
    const subgraphToken = subgraphTokenMap.get(curr.address || "");
    if (!subgraphToken) return acc;
    return [...acc, { params: { id: curr.address.toLowerCase() } }];
  }, []);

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
  const timeframe = TIMEFRAMES[1];

  const hasMigrated = await getMigrationStatus(id);

  let profile: IOrbisProfile | undefined;

  if (hasMigrated) {
    profile = await getOrbisProfileByAddress(id);
  } else {
    profile = await getPublicProfile(id);
  }

  const { data, error } = await fetchTokenHistory({
    refresh,
    limit,
    timeframe,
    metoken: parsedMeToken,
  });

  const parsedData = JSON.parse(JSON.stringify(data));

  return {
    props: {
      meToken: parsedMeToken,
      data: parsedData,
      error: error,
      profile: profile || null,
      revalidate: 300,
    },
  };
};

export default Profile;
