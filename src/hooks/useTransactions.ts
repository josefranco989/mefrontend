import { getPaginatedTransactions, getTransactions } from "graphql/getTransactions";
import openInNew from "images/openInNew.svg";
import { ProfileLocation } from "Locations";
import { useCallback, useEffect, useState } from "react";
import { formatNumber, calculateElapsedTime, getOrbisProfileByAddress } from "utilities/helpers";
import { EXPLORER_URLS } from "web3/constants";
import type { TokenTransaction } from "web3/types";
import { useRouter } from "next/router";
import { IMetokenDetails } from "utilities/types/metoken";
import { IOrbisProfile } from "utilities/types";
import { getPublicProfile } from "api/users";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

const TX_MAP: { [key: string]: string } = {
  token_bought: "Bought",
  token_sold: "Sold",
  token_spent: "Spent",
};

export const useTransactions = (
  refresh = 0,
  // limit = 1000,
  metoken: IMetokenDetails | null,
): {
  fetching: boolean;
  error: Error | null;
  // TODO: Add type
  // eslint-disable-next-line
  transactions: Array<any>;
} => {
  const router = useRouter();
  const [fetching, setFetching] = useState(true);
  // TODO: Add type
  // eslint-disable-next-line
  const [transactions, setTransactions] = useState<Array<any>>([]);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!chainId || !metoken) return;
    try {
      setFetching(true);
      const transactions = await getTransactions(Number(chainId), 1000, metoken.address);
      const profiles = await parseUserInfo(transactions);
      // TODO: Add type
      // eslint-disable-next-line
      const formattedTransactions = transactions.map((tx: any) => {
        const account = tx.type === "token_bought" ? tx.to : tx.from;
        return {
          actions: [
            {
              image: openInNew,
              onChange: () => window.open(`${EXPLORER_URLS[+chainId]}/tx/${tx.id}`, "_blank"),
            },
          ],
          activity: TX_MAP[tx.type],
          account: {
            address: account,
            image: profiles[account]?.pfp || "",
            onChange: () => router.push(ProfileLocation(account)),
            text: profiles[account]?.username || account,
          },
          amount: amountText(tx, metoken),
          metoken: `${formatNumber(tx.metokenAmount)} ${metoken.symbol}`,
          // TODO: Add functionality to handle multiple collateral tokens with USD pricing
          transaction: tx.id,
          token: ` ${formatNumber(tx.collateralAmount)} DAI`,
          time: calculateElapsedTime(tx.timestamp),
        };
      });
      setTransactions(formattedTransactions);
    } catch (fetchError) {
      // eslint-disable-next-line no-console
      console.log("Error: ", fetchError);
      setTransactions([]);
      setError(fetchError as Error);
    } finally {
      setFetching(false);
    }
  }, [router, metoken]);

  useEffect(() => {
    if (!metoken) {
      setFetching(false);
      return;
    }
    fetchData();
  }, [fetchData, metoken, refresh]);
  return { fetching, transactions, error };
};

export const usePaginatedTransactions = (
  refresh = 0,
  first = 10,
  skip = 0,
  metoken: IMetokenDetails | null,
): {
  fetching: boolean;
  error: Error | null;
  // TODO: Add type
  // eslint-disable-next-line
  transactions: Array<any>;
} => {
  const router = useRouter();
  const [fetching, setFetching] = useState(true);
  // TODO: Add type
  // eslint-disable-next-line
  const [transactions, setTransactions] = useState<Array<any>>([]);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!chainId || !metoken) return;
    try {
      setFetching(true);
      const transactions = await getPaginatedTransactions(
        Number(chainId),
        first,
        skip,
        metoken.address,
      );

      const profiles = await parseUserInfo(transactions);

      const formattedTransactions = transactions.map(tx => {
        const account = tx.type === "token_bought" ? tx.to || "" : tx.from || "";
        return {
          actions: [
            {
              image: openInNew,
              onChange: () => window.open(`${EXPLORER_URLS[+chainId]}/tx/${tx.id}`, "_blank"),
            },
          ],
          activity: TX_MAP[tx.type],
          account: {
            address: account,
            image: profiles[account]?.pfp || "",
            onChange: () => router.push(ProfileLocation(account)),
            text: profiles[account]?.username || account,
          },
          amount: amountText(tx, metoken),
          metoken: `${formatNumber(tx.metokenAmount || "0")} ${metoken.symbol}`,
          // TODO: Add functionality to handle multiple collateral tokens with USD pricing
          transaction: tx.id,
          token: ` ${formatNumber(tx.collateralAmount || "0")} DAI`,
          time: calculateElapsedTime(tx.timestamp || 0),
        };
      });
      setTransactions(formattedTransactions);
    } catch (fetchError) {
      // eslint-disable-next-line no-console
      console.log("Error: ", fetchError);
      setTransactions([]);
      setError(fetchError as Error);
    } finally {
      setFetching(false);
    }
  }, [router, first, skip, metoken]);

  useEffect(() => {
    if (!metoken) {
      // setFetching(false);
      return;
    }
    fetchData();
  }, [fetchData, metoken, refresh]);
  return { fetching, transactions, error };
};

const parseUserInfo = async (transactions: TokenTransaction[]) => {
  const userAddresses: string[] = transactions.map(tx =>
    tx.type === "token_bought" ? tx.to || "" : tx.from || "",
  );

  const profiles: { [key: string]: IOrbisProfile | any } = {};

  await Promise.all(
    userAddresses.map(async address => {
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

const amountText = (tx: TokenTransaction, metoken: IMetokenDetails): string => {
  if (tx.type === "token_bought") {
    return `${formatNumber(tx.metokenAmount || "0")} ${metoken.symbol} for ${formatNumber(
      tx.collateralAmount || "0",
    )} DAI`;
  } else if (tx.type === "token_sold") {
    return `${formatNumber(tx.metokenAmount || "0")} ${metoken.symbol} for ${formatNumber(
      tx.collateralAmount || "0",
    )} DAI`;
  } else {
    return `${tx.metokenAmount} ${metoken.symbol}`;
  }
};
