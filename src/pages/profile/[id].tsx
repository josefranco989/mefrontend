import { useMemo, useState } from "react";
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
import { TokenSwap } from "components/TokenSwap";
import { Divider, useMediaQuery } from "@mui/material";
import { fetchTokenHistory } from "hooks/useTokenHistory";
import { getMetoken } from "web3/metoken";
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
import { ChartComponent } from "components/UI/Profile/ChartsSection";
import { useBalances } from "hooks/contracts/useBalances";
import { ADDRESS_ZERO } from "web3/constants";
import { getResolvedAddress } from "web3/helpers";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;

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
  const balances = useBalances(meToken?.address || ADDRESS_ZERO);

  // eslint-disable-next-line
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
          <ProfileContainer
            token={meToken}
            profile={profile}
            id={id}
            // socialLinks={{
            //   github:
            //     profile?.accounts?.find(
            //       // TODO: Add type
            //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
            //       (arr: any) => arr.host === 'github.com',
            //     )?.id || '',
            //   twitter:
            //     profile?.accounts?.find(
            //       // TODO: Add type
            //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
            //       (arr: any) => arr.host === 'twitter.com',
            //     )?.id || '',
            // }}
          />
          {!sm && meToken && (
            <ProfilePageTokenSwapContainer>
              <TokenSwap
                metoken={{ ...meToken, image: profile?.pfp }}
                balances={balances}
                profile={profile}
              />
            </ProfilePageTokenSwapContainer>
          )}
          <Divider style={{ marginBlock: "52px 40px", marginLeft: sm ? "32px" : "0px" }} />
          <ServicesComponent
            profileAddress={id}
            metoken={meToken}
            orbisProfile={profile}
            balances={balances}
          />
          <Divider style={{ marginBlock: "52px 40px", marginLeft: sm ? "32px" : "0px" }} />
          <ChartComponent
            data={data}
            metoken={meToken}
            tvl={tvl}
            tokenPrice={tokenPrice}
            fetchingTokenHistory={false}
            setTimeframe={setTimeframe}
            timeframe={timeframe}
          />
          <Divider style={{ marginBlock: "52px 40px", marginLeft: sm ? "32px" : "0px" }} />
          <div>
            <CommunitySection metoken={meToken} tokenPrice={tokenPrice} ownerAddress={id} />
          </div>
        </ProfilePageContainerLeft>
        <ProfilePageContainerRight>
          {sm && meToken && (
            <ProfilePageTokenSwapContainer>
              <TokenSwap
                metoken={{ ...meToken, image: profile?.pfp }}
                balances={balances}
                profile={profile}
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
  let id = params?.id as string;

  if (id.includes(".eth")) {
    id = await getResolvedAddress(id);
  }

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
