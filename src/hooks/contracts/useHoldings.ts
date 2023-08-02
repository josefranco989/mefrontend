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

  const [loading, setLoading] = useState(false);
  const [sellableHoldings, setSellableHoldings] = useState<BigNumber>(BigNumber.from("0"));
  const [spendableHoldings, setSpendableHoldings] = useState<BigNumber>(BigNumber.from("0"));

  useEffect(() => {
    (async () => {
      await fetchHoldings();
    })();
    // eslint-disable-next-line
  }, [address, isConnected, userBalance]);

  const fetchHoldings = async () => {
    if (!address || !isConnected) {
      setSellableHoldings(BigNumber.from("0"));
      setSpendableHoldings(BigNumber.from("0"));
      return;
    }
    setLoading(true);
    const sellableHoldings = await calculateAssetsReturned(meTokenAddress, userBalance, address);
    const spendableHoldings = await calculateAssetsReturned(
      meTokenAddress,
      userBalance,
      ownerAddress,
    );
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
