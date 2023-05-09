import { BigNumber, Contract, providers, utils } from "ethers";

export const getCurveDetails = async (
  provider: providers.Provider,
  address: string,
  hubId: number,
): Promise<BigNumber[] | null> => {
  const abi = new utils.Interface([
    "function getCurveInfo(uint256) external view returns(uint256, uint256, uint32, uint32)",
  ]);
  try {
    const curveContract = new Contract(address, abi, provider);
    return await curveContract.getCurveInfo(hubId);
  } catch (err) {
    return null;
  }
};
