import { useContract } from "wagmi";
import { BigNumber, ContractTransaction, providers, utils } from "ethers";
import { useWallet } from "hooks/useWallet";
import { FOUNDRY_ABI } from "./abi";
import { RPC_URLS } from "web3/constants";

const CHAIN_ID = process.env.NEXT_PUBLIC_CHAIN_ID;

export const useFoundryContract = () => {
  const { signer } = useWallet();
  const rpcProvider = new providers.JsonRpcProvider(RPC_URLS[Number(CHAIN_ID)]);

  const foundryAbi: any = new utils.Interface(FOUNDRY_ABI);

  const contract = useContract({
    address: process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    abi: foundryAbi,
    signerOrProvider: signer || rpcProvider,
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

  /**
   * Will throw an error if transaction sender has not approved DAI allowance to vault contract
   * @param meTokenAddress
   * @param amountToMint
   * @param recipient
   * @returns
   */
  const mint = async (
    meTokenAddress: string,
    amountToMint: string,
    recipient: string,
  ): Promise<ContractTransaction | undefined> => {
    if (!contract) return undefined;
    try {
      const parsedAmount = utils.parseUnits(amountToMint.toString(), 18);
      const tx = await contract.mint(meTokenAddress, parsedAmount, recipient);
      return tx;
    } catch (error) {
      console.log(error);
      return undefined;
    }
  };

  const burn = async (
    meTokenAddress: string,
    amountToBurn: string,
    recipient: string,
  ): Promise<ContractTransaction | undefined> => {
    console.log("================= LOGS =================");
    console.log({ contract });
    console.log("================= LOGS =================");
    if (!contract) return undefined;
    try {
      const parsedAmount = utils.parseUnits(amountToBurn.toString(), 18);
      console.log("================= LOGS =================");
      console.log({ parsedAmount });
      console.log("================= LOGS =================");
      const tx = await contract.burn(meTokenAddress, parsedAmount, recipient);
      console.log("================= LOGS =================");
      console.log({ tx });
      console.log("================= LOGS =================");
      return tx;
    } catch (error) {
      console.log(error);
      return undefined;
    }
  };

  return {
    calculateMeTokensMinted,
    calculateAssetsReturned,
    mint,
    burn,
  };
};
