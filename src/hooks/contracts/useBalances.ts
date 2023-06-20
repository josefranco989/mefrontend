import { useEffect, useState } from "react";
import { BigNumber, Signer } from "ethers";
import { useWallet } from "hooks/useWallet";
import { useMetokenContract } from "./useMetokenContract";
import { ADDRESS_ZERO } from "web3/constants";
import { useAuth } from "contexts/Auth";

const DAI_CONTRACT = process.env.NEXT_PUBLIC_DAI_CONTRACT;

export interface IUseBalances {
  daiBalance: BigNumber;
  meTokenBalance: BigNumber;
  loading: boolean;
  updateBalances: () => Promise<void>;
}

export const useBalances = (contractAddress: string): IUseBalances => {
  const { address, signer } = useWallet();
  const { isConnected } = useAuth();

  const daiContract = useMetokenContract(DAI_CONTRACT || ADDRESS_ZERO, signer as Signer);
  const metokenContract = useMetokenContract(contractAddress || ADDRESS_ZERO, signer as Signer);

  const [loading, setLoading] = useState(false);
  const [daiBalance, setDaiBalance] = useState<BigNumber>(BigNumber.from("0"));
  const [meTokenBalance, setMeTokenBalance] = useState<BigNumber>(BigNumber.from("0"));

  useEffect(() => {
    (async () => {
      await fetchBalances();
    })();
    // eslint-disable-next-line
  }, [address, signer, isConnected]);

  const fetchBalances = async () => {
    if (!address || !isConnected) {
      setDaiBalance(BigNumber.from("0"));
      setMeTokenBalance(BigNumber.from("0"));
      return;
    }
    setLoading(true);
    const _daiBalance = await daiContract.balanceOf(address);
    const _metokenBalance = await metokenContract.balanceOf(address);
    setDaiBalance(_daiBalance);
    setMeTokenBalance(_metokenBalance);
    setLoading(false);
  };

  const updateBalances = async () => {
    await fetchBalances();
  };

  return {
    daiBalance,
    meTokenBalance,
    loading,
    updateBalances,
  };
};
