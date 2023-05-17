import { BigNumber, Contract, providers, utils } from "ethers";

import { RESERVE_WEIGHT_PRECISION, RPC_URLS } from "./constants";
import { getCurveDetails } from "./curve";
import { HUB_INFO_PARAMS } from "./data";
import { HubDetails } from "./types";

export const getHubDetails = async (provider: providers.Provider): Promise<HubDetails | null> => {
  if (!process.env.NEXT_PUBLIC_DIAMOND_CONTRACT) return null;
  const abi = new utils.Interface([
    "function count() external view returns (uint256)",
    `function getHubInfo(uint256) external view returns (${HUB_INFO_PARAMS.toString()})`,
  ]);
  const hubContract = new Contract(process.env.NEXT_PUBLIC_DIAMOND_CONTRACT, abi, provider);
  const id = Number(await hubContract.count());
  const hubDetails = await hubContract.getHubInfo(id);
  const curveDetails = await getCurveDetails(
    provider,
    process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    id,
  );
  if (!curveDetails) return null;

  return {
    id,
    refundRatio: BigNumber.from(hubDetails[3]),
    reserveWeight: BigNumber.from(curveDetails[2]).div(RESERVE_WEIGHT_PRECISION),
  };
};

export const getHubDetailsFromServer = async (): Promise<HubDetails | null> => {
  const provider = new providers.JsonRpcProvider(
    RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)],
  );

  if (!process.env.NEXT_PUBLIC_DIAMOND_CONTRACT) return null;
  const abi = new utils.Interface([
    "function count() external view returns (uint256)",
    `function getHubInfo(uint256) external view returns (${HUB_INFO_PARAMS.toString()})`,
  ]);
  const hubContract = new Contract(process.env.NEXT_PUBLIC_DIAMOND_CONTRACT, abi, provider);
  const id = Number(await hubContract.count());
  const hubDetails = await hubContract.getHubInfo(id);
  const curveDetails = await getCurveDetails(
    provider,
    process.env.NEXT_PUBLIC_DIAMOND_CONTRACT,
    id,
  );
  if (!curveDetails) return null;

  return {
    id,
    refundRatio: BigNumber.from(hubDetails[3]),
    reserveWeight: BigNumber.from(curveDetails[2]).div(RESERVE_WEIGHT_PRECISION),
  };
};
