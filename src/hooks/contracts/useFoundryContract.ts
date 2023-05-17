import { useContract } from "wagmi";
import { BigNumber, utils } from "ethers";
import { useWallet } from "hooks/useWallet";
import { FOUNDRY_ABI } from "./abi";

export const useFoundryContract = () => {
  const { signer } = useWallet();

  const foundryAbi: any = new utils.Interface(FOUNDRY_ABI);

  const contract = useContract({
    address: process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    abi: foundryAbi,
    signerOrProvider: signer,
  });

  const calculateMeTokensMinted = async (
    meTokenAddress: string,
    amountDeposited: BigNumber,
  ): Promise<BigNumber> => {
    if (!contract) return BigNumber.from("0");
    try {
      const meTokensMinted = await contract.calculateMeTokensMinted(
        meTokenAddress,
        amountDeposited,
      );
      return meTokensMinted;
    } catch (error) {
      console.log(error);
      return BigNumber.from("0");
    }
  };

  const calculateAssetsReturned = async (
    meTokenAddress: string,
    amountBurned: BigNumber,
    senderAddress: string,
  ): Promise<BigNumber> => {
    if (!contract) return BigNumber.from("0");
    try {
      const meTokensBurned = await contract.calculateAssetsReturned(
        meTokenAddress,
        amountBurned,
        senderAddress,
      );
      return meTokensBurned;
    } catch (error) {
      console.log(error);
      return BigNumber.from("0");
    }
  };

  return {
    calculateMeTokensMinted,
    calculateAssetsReturned,
  };
};
