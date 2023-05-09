import { BigNumber, constants, Contract, providers, utils } from "ethers";
// import { toast } from 'react-toastify';
// import { getAllowance } from 'web3/allowance';
import { getBalance } from "./balance";
import { ADDRESS_ZERO } from "./constants";
import { getCurveDetails } from "./curve";
import { METOKEN_INFO_RETURN } from "./data";
// import { getResolvedAddress } from './helpers';
import { getResolvedAddress } from "./helpers";
// import { calculateCollateral } from './helpers';
import { getHubDetails } from "./hub";
import { MeToken } from "./types";
import { EXPLORER_URLS, RPC_URLS, SUPPORTED_NETWORKS } from "./constants";

const provider = new providers.JsonRpcProvider(RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)]);

export const getMetoken = async (owner: string, holder?: string): Promise<MeToken | null> => {
  if (!process.env.NEXT_PUBLIC_DIAMOND_CONTRACT) return null;

  const registryAbi = new utils.Interface([
    "function foundry() public view returns(address)",
    "function getOwnerMeToken(address) external view returns(address)",
    `function getMeTokenInfo(address) external view returns(${METOKEN_INFO_RETURN.toString()})`,
  ]);
  const tokenAbi = new utils.Interface([
    "function name() public view returns(string memory)",
    "function symbol() public view returns(string memory)",
    "function totalSupply() public view returns(uint256)",
  ]);
  const registryContract = new Contract(
    process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    registryAbi,
    provider,
  );

  const ownerAddress = await getResolvedAddress(owner);
  const metokenAddress = await registryContract.getOwnerMeToken(ownerAddress);
  console.log("LINE 58");
  if (metokenAddress === ADDRESS_ZERO) return null;
  const metokenDetails = await registryContract.getMeTokenInfo(metokenAddress);
  const hubId = Number(metokenDetails[1]);
  console.log("HOOK metokenDetails: ", metokenDetails);
  const hubDetails = await getHubDetails(provider);
  const tokenContract = new Contract(metokenAddress, tokenAbi, provider);
  const name = await tokenContract.name();
  const symbol = await tokenContract.symbol();
  const balancePooled = BigNumber.from(metokenDetails[2]);
  const balanceLocked = BigNumber.from(metokenDetails[3]);
  console.log("HOOK name: ", name, symbol);

  // FIXME: To check if holder
  const balance = holder ? await getBalance(provider, metokenAddress, holder) : "0";

  const supply = await tokenContract.totalSupply();

  const curveDetails = await getCurveDetails(
    provider,
    process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    hubId,
  );

  if (!curveDetails) return null;
  const baseY = BigNumber.from(curveDetails[0]);
  const reserveWeight = BigNumber.from(curveDetails[2]);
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

  console.log("HOOK curveDetails: ", curveDetails);

  const sellableHoldingsUSD = !BigNumber.from(supply).isZero()
    ? BigNumber.from(
        await calculateBurnedReturnByOwner(
          provider,
          metokenAddress,
          BigNumber.from(balance),
          process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
          holder || owner,
        ),
      )
    : BigNumber.from("0");
  const spendableHoldingsUSD = !BigNumber.from(supply).isZero()
    ? BigNumber.from(
        await calculateBurnedReturnByOwner(
          provider,
          metokenAddress,
          BigNumber.from(balance),
          process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
          owner,
        ),
      )
    : BigNumber.from("0");
  const tvl = balanceLocked.add(balancePooled);

  console.log(sellableHoldingsUSD, spendableHoldingsUSD, tvl);
  const metoken: MeToken = {
    address: metokenAddress,
    balance: BigNumber.from(balance),
    balanceLocked,
    balancePooled,
    baseY,
    // collateralRate,
    hubId,
    name,
    owner,
    refundRatio: hubDetails?.refundRatio || BigNumber.from("0"),
    reserveWeight,
    sellableHoldingsUSD,
    spendableHoldingsUSD,
    supply,
    symbol,
    tvl,
  };

  return metoken;
};

export const calculateBurnedReturnByOwner = async (
  provider: providers.Provider,
  meToken: string,
  amount: BigNumber,
  foundry: string,
  sender: string,
): Promise<BigNumber> => {
  const abi = new utils.Interface([
    "function calculateAssetsReturned(address, uint256, address) external view returns(uint256)",
  ]);
  const foundryContract = new Contract(foundry, abi, provider);
  return await foundryContract.calculateAssetsReturned(meToken, amount, sender);
};
