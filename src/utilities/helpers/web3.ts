import { BigNumber, Contract, providers, utils } from "ethers";
import { IPFS_GATEWAY } from "utilities/constants/web3";
import { RPC_URLS } from "web3/constants";

const DIAMOND_CONTRACT = process.env.NEXT_PUBLIC_DIAMOND_CONTRACT;
const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 5;

export const parseIpfsImage = (src: string): string => {
  if (!src) return "";
  if (src.includes("https")) return src;
  const isIpfs = src.startsWith("ipfs://");
  if (!isIpfs) return src;
  const CID = src.split("ipfs://")[1];
  const parsedSrc = `${IPFS_GATEWAY}/ipfs/${CID}`;
  return parsedSrc;
};

export const calculateMeTokensMinted = async (
  meTokenAddress: string,
  amountDeposited: BigNumber,
): Promise<BigNumber> => {
  if (!meTokenAddress || !DIAMOND_CONTRACT) return BigNumber.from("0");
  const provider = new providers.JsonRpcProvider(RPC_URLS[chainId]);
  const abi = new utils.Interface([
    "function calculateMeTokensMinted(address, uint256) external view returns (uint256)",
    "function getOwnerMeToken(address) external view returns(address)",
  ]);

  const foundry = new Contract(DIAMOND_CONTRACT, abi, provider);
  return await foundry.calculateMeTokensMinted(meTokenAddress, amountDeposited);
};

export const calculateAssetsReturned = async (
  meTokenAddress: string,
  amountBurned: BigNumber,
  senderAddress: string,
): Promise<BigNumber> => {
  if (!(DIAMOND_CONTRACT && meTokenAddress && senderAddress)) return BigNumber.from("0");
  if (!meTokenAddress || !DIAMOND_CONTRACT) return BigNumber.from("0");
  console.log("Running calculateAssetsReturned");
  const provider = new providers.JsonRpcProvider(RPC_URLS[chainId]);
  const abi = new utils.Interface([
    "function calculateAssetsReturned(address, uint256, address) external view returns (uint256)",
    "function getOwnerMeToken(address) external view returns(address)",
  ]);

  const foundry = new Contract(DIAMOND_CONTRACT, abi, provider);
  return await foundry.calculateAssetsReturned(meTokenAddress, amountBurned, senderAddress);
};

export const formatCurrency = (value: string, currency: string): string => {
  return currency.includes("USDC")
    ? utils.formatUnits(value, 6).toLocaleString()
    : utils.formatEther(value).toLocaleString();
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

export const METOKEN_INFO_RETURN = [
  "address",
  "uint256",
  "uint256",
  "uint256",
  "uint256",
  "uint256",
  "uint256",
  "address",
];

// eslint-disable-next-line
export const getMetoken = async (owner: string, holder?: string): Promise<any> => {
  if (!DIAMOND_CONTRACT) return null;
  // const provider = new providers.JsonRpcProvider(RPC_URLS[5]);

  // const registryAbi = new utils.Interface([
  //   "function foundry() public view returns(address)",
  //   "function getOwnerMeToken(address) external view returns(address)",
  //   `function getMeTokenInfo(address) external view returns(${METOKEN_INFO_RETURN.toString()})`,
  // ]);
  // const tokenAbi = new utils.Interface([
  //   "function name() public view returns(string memory)",
  //   "function symbol() public view returns(string memory)",
  //   "function totalSupply() public view returns(uint256)",
  // ]);
  // const registryContract = new Contract(DIAMOND_CONTRACT, registryAbi, provider);

  // const ownerAddress = await getResolvedAddress(owner);
  // const metokenAddress = await registryContract.getOwnerMeToken(owner);
  // if (metokenAddress === ADDRESS_ZERO) return null;
  // const metokenDetails = await registryContract.getMeTokenInfo(metokenAddress);
  // const hubId = Number(metokenDetails[1]);
  // const hubDetails = await getHubDetails(provider);
  // const tokenContract = new Contract(metokenAddress, tokenAbi, provider);
  // const name = await tokenContract.name();
  // const symbol = await tokenContract.symbol();
  // const balancePooled = BigNumber.from(metokenDetails[2]);
  // const balanceLocked = BigNumber.from(metokenDetails[3]);
  // const balance = holder ? await getBalance(provider, metokenAddress, holder) : "0";
  // const supply = await tokenContract.totalSupply();
  // const curveDetails = await getCurveDetails(provider, REACT_APP_DIAMOND_CONTRACT, hubId);
  // if (!curveDetails) return null;
  // const baseY = BigNumber.from(curveDetails[0]);
  // const reserveWeight = BigNumber.from(curveDetails[2]);
  // const collateralRate = calculateCollateral(
  //   balancePooled,
  //   BigNumber.from('1'),
  //   baseY,
  //   utils.parseEther('1'),
  //   reserveWeight,
  //   BigNumber.from(supply),
  // );
  // TODO: Account for collateral USD value when collateral is not a stable coin
  // TODO: Figure out why we need to round to two decimal spots for metoken supply
  // const sellableHoldingsUSD = !BigNumber.from(supply).isZero()
  //   ? BigNumber.from(
  //       await calculateBurnedReturnByOwner(
  //         provider,
  //         metokenAddress,
  //         BigNumber.from(balance),
  //         REACT_APP_DIAMOND_CONTRACT,
  //         holder || owner,
  //       ),
  //     )
  //   : BigNumber.from("0");
  // const spendableHoldingsUSD = !BigNumber.from(supply).isZero()
  //   ? BigNumber.from(
  //       await calculateBurnedReturnByOwner(
  //         provider,
  //         metokenAddress,
  //         BigNumber.from(balance),
  //         REACT_APP_DIAMOND_CONTRACT,
  //         owner,
  //       ),
  //     )
  //   : BigNumber.from("0");
  // const tvl = balanceLocked.add(balancePooled);
  // const metoken: MeToken = {
  //   address: metokenAddress,
  //   balance: BigNumber.from(balance),
  //   balanceLocked,
  //   balancePooled,
  //   baseY,
  //   // collateralRate,
  //   hubId,
  //   name,
  //   owner,
  //   refundRatio: hubDetails?.refundRatio || BigNumber.from("0"),
  //   reserveWeight,
  //   sellableHoldingsUSD,
  //   spendableHoldingsUSD,
  //   supply,
  //   symbol,
  //   tvl,
  // };
  // return metoken;
};

export const calculateRequiredCollateral = (
  balancePooled: BigNumber,
  baseX: BigNumber,
  baseY: BigNumber,
  desiredTokens: BigNumber,
  reserveWeight: BigNumber,
  supply: BigNumber,
): BigNumber => {
  // (baseY * reserveWeight) / (baseX * (supply + desiredTokens) ** 2) -
  // balancePooled
  if (!supply) {
    return baseY.mul(reserveWeight).div(baseX.mul(desiredTokens.pow(2)));
  }

  //  ((desiredTokens / supply + 1) ** (1 / reserveWeight) - 1) * balancePooled
  let desiredRate: BigNumber;
  if (supply.eq("0")) {
    desiredRate = BigNumber.from("0");
  } else {
    desiredRate = utils.parseEther(desiredTokens.toString()).div(supply);
  }
  const desiredRatePlusOne = utils.formatEther(desiredRate.add(utils.parseEther("1")));

  const desiredWithMultiplier =
    Number(desiredRatePlusOne) ** (1 / Number(utils.formatUnits(reserveWeight.toString(), 6))) - 1;

  const requiredCollateral = utils
    .parseUnits(desiredWithMultiplier.toFixed(18))
    .mul(balancePooled)
    .div(utils.parseEther("1"));

  return requiredCollateral;
};

export const spendRate = (
  balanceLocked: number,
  balancePooled: number,
  baseX: number,
  baseY: number,
  holdings: number,
  reserveWeight: number,
  supply: number,
): number => {
  const targetSupply = supply - holdings;
  const tP = targetPrice(baseX, baseY, reserveWeight, targetSupply);
  return balancePooled - targetSupply * tP * reserveWeight + balanceLocked * (holdings / supply);
};

// TODO: All token calculations should use BigNumber or string, not number
const targetPrice = (
  baseX: number,
  baseY: number,
  reserveWeight: number,
  targetSupply: number,
): number => {
  const exp = 1 / reserveWeight - 1;
  return (baseY / baseX ** exp) * targetSupply ** exp;
};

export const getMetokenEquivalentOfDAI = async (
  metokenAddress: string,
  metokenSymbol: string,
  dai: string,
): Promise<string | null> => {
  if (!dai || dai === "") return null;
  if (!(metokenAddress && metokenSymbol)) return null;
  const bigNumber = parseCurrencyAsBigNumber(dai, "DAI");
  const res = await calculateMeTokensMinted(metokenAddress, bigNumber);
  const formattedCurrency = formatCurrency(res.toString(), "DAI");
  return formattedCurrency;
};
