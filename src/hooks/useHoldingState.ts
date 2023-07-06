// TODO: All token amounts should be BigNumber or string, not number

import { fillMissingCandles } from "components/UI/Profile/ChartsSection/TvlChart/helpers";
import { getHoldingState } from "graphql/getHoldingState";
import { ProfileLocation } from "Locations";
import { useCallback, useEffect, useState } from "react";
import {
  calculatePercentageChange,
  formatNumber,
  getOrbisProfileByAddress,
} from "utilities/helpers";
import { MILLISECONDS_WEEK } from "utilities/constants";
import { getResolvedAddress } from "web3/helpers";
import { FormattedHoldingState, MeToken2 } from "web3/types";
import { useRouter } from "next/router";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";
import { getPublicProfile } from "api/users";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

export const useHoldingState = (
  refresh = 0,
  user?: string | null,
  metoken?: IMetokenDetails | null,
): {
  fetching: boolean;
  error: Error | null;
  holdingState: FormattedHoldingState | null;
} => {
  const router = useRouter();
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [holdingState, setHoldingState] = useState<FormattedHoldingState | null>(null);

  const fetchData = useCallback(async () => {
    if (!chainId || !metoken || !user) return;
    try {
      // Set fetching back to true when user logs in
      setFetching(true);
      const weekStart = Math.round(Date.now() / 1000 - MILLISECONDS_WEEK / 1000);
      const resolvedUserAddress = await getResolvedAddress(user);
      const { holding, meToken: token } = await getHoldingState(
        Number(chainId),
        resolvedUserAddress,
        metoken.address.toLowerCase(),
        weekStart,
      );

      console.log("L0 holding...: ", holding);

      if (!(token && holding)) return;
      const formattedState = await createFormattedHoldingState(holding, token, weekStart, router);
      setHoldingState(formattedState);
    } catch (fetchError) {
      setHoldingState(null);
      setError(fetchError as Error);
      // eslint-disable-next-line no-console
      console.log("Error: ", fetchError);
    } finally {
      setFetching(false);
    }
  }, [router, metoken, user]);

  useEffect(() => {
    if (!user || !metoken) {
      setFetching(false);
      return;
    }
    fetchData();
  }, [fetchData, user, refresh, metoken]);

  return { error, fetching, holdingState };
};

const createDiscountRateCandles = (
  currencyPrices: {
    close: number;
    to: number;
  }[],
  // TODO: Add type for state
  // eslint-disable-next-line
  states: any,
) => {
  const candles: { x: number; y: number }[] = [];
  const stateLen = states.length;
  const currencyLen = currencyPrices.length;
  let statePtr = stateLen - 1;
  let currencyPtr = currencyLen - 1;
  const startTimestamp = states[states.length - 1].end;
  while (currencyPtr >= 0) {
    if (statePtr > 0 && states[statePtr - 1].end <= currencyPrices[currencyPtr].to) {
      statePtr--;
    }
    // Values are priced in terms of the MeToken collateral token
    // TODO: Handle all collateral currencies besides USD
    if (startTimestamp <= currencyPrices[currencyPtr].to) {
      candles.push({
        x: currencyLen - currencyPtr,
        y: states[statePtr].last.discountRate * currencyPrices[currencyPtr].close,
      });
    } else {
      candles.push({
        x: currencyLen - currencyPtr,
        y: 0,
      });
    }
    currencyPtr--;
  }
  return candles;
};

const spendableChange = (
  // TODO: Add type
  // eslint-disable-next-line
  currentState: any,
  // TODO: Add type
  // eslint-disable-next-line
  startState: any,
  // TODO: Add type
  // eslint-disable-next-line
  startMetokenState: any,
  // TODO: Add type
  // eslint-disable-next-line
  currentMetokenState: any,
) => {
  const startAmount = startState.length ? startState[0].amount : 1;
  let startRate = startMetokenState.length ? startMetokenState[0].last.currentRate : 1;
  // If supply in current state is 0 then set start spend rate to 0
  if (!currentMetokenState.supply) startRate = 0;
  // If initial state does not exist then simply return 0
  if (!startAmount || !startRate) return 0;
  return calculatePercentageChange(
    currentState.amount * currentMetokenState.currentRate,
    startAmount * startRate,
  );
};

const createFormattedHoldingState = async (
  // TODO: Add type
  // eslint-disable-next-line
  holding: any,
  metoken: MeToken2,
  weekStart: number,
  // TODO: Add type
  // eslint-disable-next-line
  router: any,
) => {
  const filledCurrencyCandles = fillMissingCandles(
    // currencyPriceCandles,
    weekStart,
    true,
  );
  const formattedHolders = await formatHolders(
    metoken.owner.holdings,
    metoken.holdings,
    metoken?.state?.currentRate || "0",
    metoken?.state?.supply || "0",
    router,
  );
  const formattedState = {
    discountRate: `${formatNumber(Number(metoken?.state?.discountRate || "0") * 100)}%`,
    discountRateCandles: createDiscountRateCandles(
      filledCurrencyCandles,
      metoken.after.concat(metoken.before),
    ),
    // TODO: Add type
    // eslint-disable-next-line
    holders: formattedHolders.sort((a: any, b: any) => b.amount - a.amount),
    totalHolders: metoken?.state?.totalHolders
      ? `${formatNumber(metoken.state.totalHolders, 0)}`
      : 0,
    totalHoldings: `${formatNumber(metoken.owner.totalHoldings, 0)}`,
    sellableHoldings: holding
      ? formatNumber(holding.state.amount * holding.token?.state.sellRate)
      : 0,
    spendableHoldings: {
      change: holding
        ? spendableChange(holding.state, holding.firstState, metoken.before, metoken.state)
        : 0,
      current: holding ? formatNumber(holding.state.amount * holding.token?.state.currentRate) : 0,
    },
  };
  return formattedState;
};

const formatHolders = async (
  // TODO: Add type
  // eslint-disable-next-line
  holdings: any,
  // TODO: Add type
  // eslint-disable-next-line
  holders: any,
  currentRate: string,
  supply: string,
  // TODO: Add type
  // eslint-disable-next-line
  router: any,
) => {
  const profiles = await parseUserInfo(holders, holdings);
  // TODO: Add type
  // eslint-disable-next-line
  const formattedHolders: any = [];
  // TODO: Add type
  // eslint-disable-next-line
  holders.forEach((holder: any) => {
    const percentage = `${formatNumber((holder.amount / Number(supply)) * 100)}%`;
    formattedHolders.push({
      account: {
        address: holder.user.id,
        image: profiles[holder.user.id]?.pfp || "",
        onChange: () => router.push(ProfileLocation(holder.user.id)),
        text: profiles[holder.user.id]?.username || holder.user.id,
      },
      actions: [
        {
          onChange: () => router.push(ProfileLocation(holder.user.id)),
          outline: true,
          style: { padding: "10px" },
          text: "View profile",
        },
      ],
      amount: formatNumber(holder.amount),
      percentage,
      value: `$${formatNumber(Number(currentRate) * holder.amount)}`,
    });
  });
  return formattedHolders;
};

// TODO: Add type
// eslint-disable-next-line
const parseUserInfo = async (holders: any, holdings: any) => {
  // TODO: Add type
  const holderAddresses: string[] = holders.map(
    // eslint-disable-next-line
    (holder: any) => holder.user.id,
  );
  const holdingOwnerAddresses: string[] = holdings.map(
    // TODO: Add type
    // eslint-disable-next-line
    (holding: any) => holding.token.owner.id,
  );
  const profiles: { [key: string]: IOrbisProfile } = {};
  await Promise.all(
    holderAddresses.concat(holdingOwnerAddresses).map(async address => {
      const profile = await getOrbisProfileByAddress(address);
      if (profile) {
        profiles[address] = profile;
      } else {
        const publicProfile = await getPublicProfile(address);
        profiles[address] = publicProfile;
      }
    }),
  );
  return profiles;
};
