import { BigNumber, Contract, Signer, providers, utils } from "ethers";
import { IPFS_GATEWAY } from "utilities/constants/web3";

export const parseIpfsImage = (src: string): string => {
  if (!src) return "";
  const isIpfs = src.startsWith("ipfs://");
  if (!isIpfs) return src;
  const CID = src.split("ipfs://")[1];
  const parsedSrc = `${IPFS_GATEWAY}/ipfs/${CID}`;
  return parsedSrc;
};

export const calculateMeTokensMinted = async (
  providerOrSigner: providers.Provider | Signer,
  contractAddress: string,
  meTokenAddress: string,
  amountDeposited: BigNumber,
): Promise<BigNumber> => {
  if (!(contractAddress && meTokenAddress)) return BigNumber.from("0");
  const abi = new utils.Interface([
    "function calculateMeTokensMinted(address, uint256) external view returns (uint256)",
  ]);
  const foundry = new Contract(contractAddress, abi, providerOrSigner);
  return await foundry.calculateMeTokensMinted(meTokenAddress, amountDeposited);
};

export const calculateAssetsReturned = async (
  providerOrSigner: providers.Provider | Signer,
  contractAddress: string,
  meTokenAddress: string,
  amountBurned: BigNumber,
  senderAddress: string,
): Promise<BigNumber> => {
  if (!(contractAddress && meTokenAddress && senderAddress)) return BigNumber.from("0");
  const abi = new utils.Interface([
    "function calculateAssetsReturned(address, uint256, address) external view returns (uint256)",
  ]);
  const foundry = new Contract(contractAddress, abi, providerOrSigner);
  return await foundry.calculateAssetsReturned(meTokenAddress, amountBurned, senderAddress);
};

export const formatCurrency = (value: string, currency: string): string => {
  if (currency.includes("USDC")) {
    return utils.formatUnits(value, 6).toLocaleString();
  } else {
    return utils.formatEther(value).toLocaleString();
  }
};

export const parseCurrencyAsBigNumber = (
  value: string | number,
  currencySymbol?: string,
): BigNumber => {
  let parsed = BigNumber.from(0);
  if (!value) return parsed;
  if (typeof value !== "string") value = value.toString();
  try {
    if (currencySymbol && currencySymbol.includes("USDC")) {
      const newValue = handleOverflow(value, 6);
      parsed = utils.parseUnits(newValue, 6);
    } else {
      const newValue = handleOverflow(value, 18);
      parsed = utils.parseEther(newValue);
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
  }
  return parsed;
};

const handleOverflow = (value: string, maxFractional: number): string => {
  let newValue = value;
  const integer = value.split(".")[0];
  let fractional = value.split(".")[1];
  if (!fractional) return value;
  if (fractional.length > maxFractional) {
    const increment = fractional[fractional.length - 2];
    const incrementNumber = Number(increment) + 1;
    fractional = replaceAtIndex(fractional, fractional.length - 2, incrementNumber.toString());
    fractional = fractional.substr(0, maxFractional);
  }
  newValue = integer + "." + fractional;
  return newValue;
};

const replaceAtIndex = (originalString: string, index: number, newValue: string): string => {
  return (
    originalString.substr(0, index) + newValue + originalString.substr(index + newValue.length)
  );
};
