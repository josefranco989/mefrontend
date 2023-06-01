import { BigNumber } from "ethers";
import { CSSProperties } from "react";

export interface HubDetails {
  id: number;
  refundRatio: BigNumber;
  reserveWeight: BigNumber;
}

// FIXME: Fix that BigNumber | any
export interface MeToken {
  address: string;
  balance: BigNumber | any;
  balanceLocked: BigNumber | any;
  balancePooled: BigNumber | any;
  baseY: BigNumber | any;
  // TODO Review, this is not needed, remove in the next release if it is true.
  // collateralRate: BigNumber;
  hubId: number;
  name: string;
  refundRatio: BigNumber | any;
  reserveWeight: BigNumber | any;
  owner: string;
  sellableHoldingsUSD: BigNumber | any;
  spendableHoldingsUSD: BigNumber | any;
  supply: BigNumber | any;
  symbol: string;
  tvl: BigNumber | any;
}

// TODO: combine MeToken types at some point
export type MeToken2 = {
  id: string;
  collateralToken?: any;
  createdAt?: Date;
  holdings?: any[] | null;
  hub?: any;
  name?: string;
  owner?: any;
  previousOwner?: any;
  state?: {
    balanceLocked?: string;
    balancePooled?: string;
    currentRate?: string;
    discountRate?: string;
    marketCap?: string;
    supply?: string;
    totalHolders?: string;
    totalVolume?: string;
    tvl?: string;
  };
  symbol?: string;
  transactions?: any[];
  hourlyStates?: any[];
  dailyStates?: any[];
  monthlyStates?: any[];
  before?: any;
  after?: any;
};

export type CurrencyPriceCandle = {
  id: string;
  currency?: any;
  group?: any;
  from?: Date;
  to?: Date;
  open?: string;
  openRef?: any;
  close?: string;
  closeRef?: any;
  low?: string;
  lowRef?: any;
  high?: string;
  highRef?: any;
};

export type MeTokenState = {
  id: string;
  metoken?: any;
  start?: Date;
  end?: Date;
  first?: {
    id: string;
    balanceLocked?: string;
    balancePooled?: string;
    buyRate?: string;
    currencyPrices?: any[];
    discountRate?: string;
    marketCap?: string;
    metoken?: any;
    sellRate?: string;
    spendRate?: string;
    supply?: string;
    timestamp?: Date;
    totalHolders?: string;
    totalVolume?: string;
    tvl?: string;
  };
  last?: {
    id: string;
    balanceLocked?: string;
    balancePooled?: string;
    currencyPrices?: any[];
    currentRate?: string;
    discountRate?: string;
    metoken?: any;
    sellRate?: string;
    supply?: string;
    timestamp?: Date;
    totalHolders?: string;
    tvl?: string;
  };
};

export type Holding = {
  id: string;
  amount?: number;
  since?: string;
  state?: any;
  stateUser?: any[];
  user?: any;
  token?: MeToken2;
  before?: any;
  after?: any;
};

export type Holders = {
  account: {
    address: string;
    image: string;
    onChange: () => void;
    text: string;
  };
  actions: Array<{
    onChange: () => void;
    outline: boolean;
    style: CSSProperties;
    text: string;
  }>;
  amount: string;
  percentage: string;
  value: string;
};

export type FormattedHoldingState = {
  discountRate: string;
  discountRateCandles: any[];
  holders: Array<Holders>;
  totalHolders: string | number;
  totalHoldings: string;
  sellableHoldings: string | number;
  spendableHoldings: {
    change: number;
    current: string | number;
  };
};

export type User = {
  id: string;
  holdings?: Holding[] | null;
  metoken?: MeToken2;
  totalHoldings?: string;
  transactions?: any[];
};

export type TokenTransaction = {
  id: string;
  type?: any;
  from?: string;
  to?: string;
  collateralAmount?: string;
  metoken?: MeToken2;
  metokenAmount?: string;
  timestamp?: number;
};
