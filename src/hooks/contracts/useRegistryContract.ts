import { useContract } from "wagmi";
import { utils } from "ethers";
import { useWallet } from "hooks/useWallet";
import { ADDRESS_ZERO } from "web3/constants";
import { REGISTRY_ABI } from "./abi";

export const useRegistryContract = () => {
  const { signer } = useWallet();

  const abi: any = new utils.Interface(REGISTRY_ABI);

  const contract = useContract({
    address: process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    abi: abi,
    signerOrProvider: signer,
  });

  const getOwnerMeToken = async (owner: string): Promise<string> => {
    // if (!contract) return ADDRESS_ZERO;
    try {
      // FIXME: Check
      if (!contract || !signer) return ADDRESS_ZERO;
      const ownersMeToken = await contract.getOwnerMeToken(owner);
      return ownersMeToken;
    } catch (error) {
      console.log(error);
      return ADDRESS_ZERO;
    }
  };

  return {
    getOwnerMeToken,
  };
};
