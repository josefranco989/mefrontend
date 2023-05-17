import { erc20ABI, useContract } from "wagmi";
import { BigNumber } from "ethers";
import { useWallet } from "hooks/useWallet";

export const useMetokenContract = (metokenAddress: string) => {
  const { signer } = useWallet();

  const contract = useContract({
    address: metokenAddress,
    abi: erc20ABI,
    signerOrProvider: signer,
  });

  const name = async (): Promise<string> => {
    if (!contract) return "";
    try {
      const name = await contract.name();
      return name;
    } catch (error) {
      console.log(error);
      return "";
    }
  };

  const symbol = async (): Promise<string> => {
    if (!contract) return "";
    try {
      const symbol = await contract.symbol();
      return symbol;
    } catch (error) {
      console.log(error);
      return "";
    }
  };

  const supply = async (): Promise<BigNumber> => {
    if (!contract) return BigNumber.from("0");
    try {
      const totalSupply = await contract.totalSupply();
      return totalSupply;
    } catch (error) {
      console.log(error);
      return BigNumber.from("0");
    }
  };

  return {
    name,
    symbol,
    supply,
  };
};
