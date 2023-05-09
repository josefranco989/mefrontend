import { BigNumber, ethers, providers, utils } from "ethers";
import { isAddress } from "ethers/lib/utils";
// import { formatCurrency, parseCurrencyAsBigNumber } from 'utils/utils';
// import { getAllowance } from './allowance';
import { EXPLORER_URLS, RPC_URLS, SUPPORTED_NETWORKS } from "./constants";
// import { calculateMeTokensMinted } from './metoken';

const {
  REACT_APP_DAI_CONTRACT,
  REACT_APP_VAULT_CONTRACT,
  REACT_APP_DIAMOND_CONTRACT,
  REACT_APP_CHAIN_ID,
} = process.env;

const infuraProvider = new providers.JsonRpcProvider(RPC_URLS[Number(REACT_APP_CHAIN_ID)]);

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
