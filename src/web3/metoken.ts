import { BigNumber, constants, Contract, providers, Signer, utils } from "ethers";
import { toast } from "react-toastify";
import { getAllowance } from "./allowance";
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
import { Web3Provider } from "@ethersproject/providers";
import { IMetokenDetails } from "utilities/types/metoken";

export const createMetoken = async (
  // provider: providers.Web3Provider,
  provider: any,
  // Added Signer, change types
  signer: any,
  tokenName: string,
  tokenSymbol: string,
  depositAmount: string,
  creator: string,
  hubId: number,
): Promise<providers.TransactionResponse | null> => {
  console.log("Creating METOKEN: ", tokenName, tokenSymbol, depositAmount, creator, hubId);

  if (
    !process.env.NEXT_PUBLIC_DAI_CONTRACT ||
    !process.env.NEXT_PUBLIC_DIAMOND_CONTRACT ||
    !process.env.NEXT_PUBLIC_VAULT_CONTRACT
  )
    return null;
  if (depositAmount !== "0") {
    const allowance = await getAllowance(
      provider,
      process.env.NEXT_PUBLIC_DAI_CONTRACT,
      creator,
      process.env.NEXT_PUBLIC_VAULT_CONTRACT,
    );

    console.log("ALLOWANCE: ", allowance);

    if (allowance === "0") {
      toast.error("DAI allowance not approved!");
      return null;
    }
  }

  console.log("After Allowance");

  const abi = new utils.Interface([
    "function subscribe(string calldata, string calldata, uint256, uint256) external",
  ]);

  const registryContract = new Contract(process.env.NEXT_PUBLIC_DIAMOND_CONTRACT, abi, signer);

  console.log("After Allowance 2");

  const parsedAmount = utils.parseUnits(depositAmount.toString(), 18);
  console.log("ParsedAmount: ", parsedAmount);

  const registerTx = await registryContract.subscribe(tokenName, tokenSymbol, hubId, parsedAmount);

  return registerTx;
};

export const getMetoken = async (
  owner: string,
  holder?: string,
): Promise<IMetokenDetails | null> => {
  const provider = new providers.JsonRpcProvider(
    RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)],
  );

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
  console.log("Before getOwnerMeToken");
  const metokenAddress = await registryContract.getOwnerMeToken(ownerAddress);
  if (metokenAddress === ADDRESS_ZERO) return null;
  console.log("Before getMeTokenInfo");
  const metokenDetails = await registryContract.getMeTokenInfo(metokenAddress);

  const hubId = Number(metokenDetails[1]);
  console.log("Before getHubDetails");
  const hubDetails = await getHubDetails(provider);
  const tokenContract = new Contract(metokenAddress, tokenAbi, provider);
  const name = await tokenContract.name();
  const symbol = await tokenContract.symbol();
  const balancePooled = BigNumber.from(metokenDetails[2]);
  const balanceLocked = BigNumber.from(metokenDetails[3]);

  // FIXME: To check if holder
  console.log("Before getBalance");
  const balance = holder ? await getBalance(provider, metokenAddress, holder) : "0";

  console.log("Before totalSupply");
  const supply = await tokenContract.totalSupply();
  console.log({ supply });

  console.log("Before getCurveDetails");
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

  console.log("Before calculateBurnedReturnByOwner 1");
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

  console.log("Before calculateBurnedReturnByOwner 2");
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

  const metoken: IMetokenDetails = {
    address: metokenAddress,
    balance,
    balanceLocked: balanceLocked.toString(),
    balancePooled: balancePooled.toString(),
    baseY: baseY.toString(),
    // collateralRate,
    hubId,
    tokenName: name,
    ownerAddress: owner,
    refundRatio: hubDetails?.refundRatio.toString() || "0",
    reserveWeight: reserveWeight.toString(),
    sellableHoldingsUSD: sellableHoldingsUSD.toString(),
    spendableHoldingsUSD: spendableHoldingsUSD.toString(),
    supply,
    symbol,
    tvl: tvl.toString(),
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
