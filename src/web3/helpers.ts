import { BigNumber, ethers, providers, utils } from "ethers";
import { isAddress } from "ethers/lib/utils";
// import { formatCurrency, parseCurrencyAsBigNumber } from 'utils/utils';
// import { getAllowance } from './allowance';
import { EXPLORER_URLS, RPC_URLS, SUPPORTED_NETWORKS } from "./constants";
import { getAllowance } from "./allowance";
// import { calculateMeTokensMinted } from './metoken';

const infuraProvider = new providers.JsonRpcProvider(
  RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)],
);

/**
 * Checks if passed identity is ens name or address,
 * @param ensOrAddress
 * @returns address
 */

export const getResolvedAddress = async (ensOrAddress: string): Promise<string> => {
  if (isAddress(ensOrAddress)) return ensOrAddress;
  if (ensOrAddress.indexOf(".eth") < 0) {
    return ensOrAddress;
  }
  const address = await infuraProvider.resolveName(ensOrAddress);
  if (!address) return ensOrAddress;
  return address.toLowerCase();
};

export const getTransactionUrl = (chainId: number, hash: string): string =>
  `${EXPLORER_URLS[chainId]}/tx/${hash}`;

export const getChecksumAddress = (address: string): string => {
  const isValid = ethers.utils.isAddress(address);
  if (!isValid) return "";
  else return ethers.utils.getAddress(address);
};

export const hasApprovedDaiAllowance = async (
  // provider: providers.Web3Provider,
  provider: any,
  signer: any,
  address: string,
): Promise<boolean> => {
  const allowance = await getAllowance(
    provider,
    process.env.NEXT_PUBLIC_DAI_CONTRACT || "",
    address,
    process.env.NEXT_PUBLIC_VAULT_CONTRACT || "",
  );
  return allowance !== "0";
};
