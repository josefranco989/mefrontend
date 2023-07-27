import { useEffect, useState } from "react";
import { BigNumber } from "ethers";
import { useWallet } from "hooks/useWallet";
import { useAuth } from "contexts/Auth";
import { calculateAssetsReturned } from "utilities/helpers";

export interface IUseHoldingsState {
  sellableHoldings: BigNumber;
  spendableHoldings: BigNumber;
  loading: boolean;
  updateHoldings: () => Promise<void>;
}

export const useHoldingsState = (
  meTokenAddress: string,
  ownerAddress: string,
  userBalance: BigNumber,
): IUseHoldingsState => {
  const { address } = useWallet();
  const { isConnected } = useAuth();

  console.log({ meTokenAddress, userBalance, ownerAddress });

  const [loading, setLoading] = useState(false);
  const [sellableHoldings, setSellableHoldings] = useState<BigNumber>(BigNumber.from("0"));
  const [spendableHoldings, setSpendableHoldings] = useState<BigNumber>(BigNumber.from("0"));

  useEffect(() => {
    console.log("Running useEffect");
    (async () => {
      await fetchHoldings();
    })();
    // eslint-disable-next-line
  }, [address, isConnected]);

  const fetchHoldings = async () => {
    console.log("Running fetchHoldings");
    if (!address || !isConnected) {
      console.log("fetchHoldings - not connected");
      setSellableHoldings(BigNumber.from("0"));
      setSpendableHoldings(BigNumber.from("0"));
      return;
    }
    setLoading(true);
    console.log("fetchHoldings - before calculateAssetsReturned");
    const sellableHoldings = await calculateAssetsReturned(meTokenAddress, userBalance, address);
    const spendableHoldings = await calculateAssetsReturned(
      meTokenAddress,
      userBalance,
      ownerAddress,
    );
    console.log("fetchHoldings - after calculateAssetsReturned");
    console.log(sellableHoldings.toString(), spendableHoldings.toString());
    setSellableHoldings(sellableHoldings);
    setSpendableHoldings(spendableHoldings);
    setLoading(false);
  };

  const updateHoldings = async () => {
    await fetchHoldings();
  };

  return {
    sellableHoldings,
    spendableHoldings,
    loading,
    updateHoldings,
  };
};
