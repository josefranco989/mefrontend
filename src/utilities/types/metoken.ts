import { BigNumber } from "ethers";

export interface IMetokenDetails {
  address: string;
  balance: string;
  balancePooled: string;
  balanceLocked: string;
  baseY: string;
  hubId: number;
  image?: string;
  ownerAddress: string;
  reserveWeight: string;
  refundRatio: string;
  sellableHoldingsUSD: string;
  spendableHoldingsUSD: string;
  supply: string;
  symbol: string;
  tvl: string;
  tokenName: string;
}

export interface IMetokenConfig {
  address: string;
  name: string;
  symbol: string;
}
