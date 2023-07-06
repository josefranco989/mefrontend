import { erc20ABI, useContract } from "wagmi";
import { BigNumber, Signer, constants } from "ethers";
import { parseCurrencyAsBigNumber } from "utilities/helpers";

export const useMetokenContract = (metokenAddress: string, signer: Signer) => {
  // const { signer } = useWallet();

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

  const allowance = async (ownerAddress: string, spenderAddress: string) => {
    if (!contract) return "0";
    try {
      const allowance = await contract.allowance(
        ownerAddress as `0x${string}`,
        spenderAddress as `0x${string}`,
      );
      return allowance.toString();
    } catch (error) {
      console.log(error);
      return "0";
    }
  };

  const approve = async (spenderAddress: string) => {
    if (!contract) return false;
    try {
      const tx = await contract.approve(spenderAddress as `0x${string}`, constants.MaxUint256);
      await tx.wait();
      return true;
    } catch (error) {
      return false;
    }
  };

  const balanceOf = async (address: string) => {
    if (!contract) return BigNumber.from("0");
    try {
      const balance = await contract.balanceOf(address as `0x${string}`);
      return balance;
    } catch (error) {
      console.log(error);
      return BigNumber.from("0");
    }
  };

  const transfer = async (address: string, amount: string, symbol: string) => {
    if (!contract) return null;
    try {
      const formattedAmount = parseCurrencyAsBigNumber(amount, symbol);
      const tx = await contract.transfer(address as `0x${string}`, formattedAmount);
      return tx;
    } catch (error) {
      return null;
    }
  };

  return {
    name,
    symbol,
    supply,
    allowance,
    approve,
    balanceOf,
    transfer,
  };
};
