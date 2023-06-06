// TODO: All token amounts should be BigNumber or string, not number

import { fetchUsers } from "api/users";
import { getUsers } from "api/users";
// import { useWallet } from 'contexts/WalletContext';
import { useWallet } from "./useWallet";
import { utils } from "ethers";
import { getProfileOverview } from "graphql/getProfileOverview";
import follow from "images/follow.svg";
import { ProfileLocation } from "Locations";
import { useCallback, useEffect, useState } from "react";
// import { useHistory } from 'react-router';
// import { useRouter } from 'next/navigation';
import { useRouter } from "next/router";
import { formatNumber } from "utilities/helpers";
import { calculatePercentageChange } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";
import { calculateBurnedReturnByOwner } from "web3/metoken";
import { useOrbisContext } from "contexts/Orbis";
import { useAuth } from "contexts/Auth";
const DIAMOND_CONTRACT = process.env.NEXT_PUBLIC_DIAMOND_CONTRACT;

export const useProfileOverview = (
  refresh = 0,
  user: string,
): {
  fetching: boolean;
  error: Error | null;
  // TODO: Add type
  profileData: any;
} => {
  const { orbisProfile, isConnected } = useAuth();

  // const { metoken: token } = useGlobalState();

  const token = orbisProfile?.metoken;
  const address = orbisProfile?.address;

  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;
  const { provider } = useWallet();
  // const history = useHistory();
  const history = useRouter();
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  // TODO: Add type
  const [profileData, setProfileData] = useState<any>({
    metoken: null,
    holdings: null,
  });

  const fetchData = useCallback(async () => {
    if (!chainId || !DIAMOND_CONTRACT || !provider) return;
    try {
      setFetching(true);
      const profile = await getProfileOverview(
        +chainId,
        user.toLowerCase(),
        token?.address || ADDRESS_ZERO,
        1,
      );

      // TODO: Add types to return
      // If user exists then parse necessary data
      if (profile.user) {
        const metoken = parseMetokenData(profile.user?.metoken, profile.before);
        const owners = await parseTokenOwners(profile.user?.holdings);
        // TODO: Add type

        let holdings = profile.user?.holdings
          ? await Promise.all(
              // TODO: Add type
              profile.user?.holdings?.map(async (holding: any) => {
                const sellable = utils.formatEther(
                  await calculateBurnedReturnByOwner(
                    provider,
                    holding.token.id,
                    utils.parseEther(holding.state.amount),
                    DIAMOND_CONTRACT,
                    profile.user?.id || ADDRESS_ZERO,
                  ),
                );
                const spendable = utils.formatEther(
                  await calculateBurnedReturnByOwner(
                    provider,
                    holding.token.id,
                    utils.parseEther(holding.state.amount),
                    DIAMOND_CONTRACT,
                    holding.token.owner.id || ADDRESS_ZERO,
                  ),
                );
                // TODO: Handle so token is priced in USD instead of collateral asset
                // const filledCandles = fillMissingCandles(
                //   profile.currencyPriceCandles,
                //   true,
                // );
                return {
                  // TODO: Add follow function here
                  actions: [{ image: follow, onChange: () => null }],
                  // chart: createCandles(
                  //   filledCandles,
                  //   holding.token.after.concat(holding.token.before),
                  // ),
                  discount: holding.token.state.discountRate,
                  amount: holding.state.amount,
                  sellable,
                  spendable,
                  user: {
                    address: holding.token.owner.id,
                    image: owners[holding.token.owner.id]?.image || "",
                    onChange: () => history.push(ProfileLocation(holding.token.owner.id)),
                    text: owners[holding.token.owner.id]?.name || holding.token.owner.id,
                  },
                };
              }),
            )
          : [];
        holdings = holdings
          // TODO: Add type
          .sort((a: any, b: any) => b.spendable - a.spendable)
          .map(holding => {
            return {
              ...holding,
              amount: `${formatNumber(holding.amount)}`,
              discount: `${formatNumber(holding.discount)}%`,
              sellable: `$${formatNumber(holding.sellable)}`,
              spendable: `$${formatNumber(holding.spendable)}`,
            };
          });
        setProfileData({ metoken, holdings });
      }
    } catch (fetchError) {
      setProfileData({ metoken: null, holdings: null });
      setError(fetchError as Error);
      console.log("Error: ", fetchError);
    } finally {
      setFetching(false);
    }
  }, [chainId, history, provider, token, user]);

  useEffect(() => {
    if (!user) return;
    fetchData();
  }, [fetchData, user, refresh]);

  return { error, fetching, profileData };
};

// // Make sure lastest timestamp is not the most recent one
// const ensureNotLatest = (start: number, end: number, current: number) => {
//     return !(current >= start && current <= end)
// }

// TODO: Add type
const parseMetokenData = (metoken: any, beforeStates: any) => {
  // If metoken does not exist then return an empty array.
  if (!metoken) return [];
  let holdersChange = 0;
  let tvlChange = 0;
  const { totalHolders, tvl } = metoken.state;
  // Check for states that exist before the week as the last existing state will represent the state to compare the current state to.
  if (beforeStates.length) {
    const { totalHolders: startHolders, tvl: startTvl } = beforeStates[0].last;
    holdersChange = totalHolders - startHolders;
    tvlChange = calculatePercentageChange(tvl, startTvl);
  } else {
    holdersChange = totalHolders - 0;
    tvlChange = calculatePercentageChange(tvl, 0);
  }

  return [
    {
      change: `${formatNumber(Math.abs(tvlChange))}%`,
      current: `$${formatNumber(tvl)}`,
      negative: tvlChange < 0,
      title: "TVL",
    },
    {
      change: Math.abs(holdersChange),
      current: totalHolders,
      negative: holdersChange < 0,
      title: "Total Holders",
    },
  ];
};

// TODO: Add type
const parseTokenOwners = async (holdings: any) => {
  // TODO: Add type
  const ownerAddresses = holdings.map((holding: any) => holding.token.owner.id);
  const res = await getUsers(ownerAddresses);
  // const data = await res.json();
  return res.users;
};
