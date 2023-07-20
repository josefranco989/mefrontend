export interface TokenState {
  current: string;
  change: number;
}

export interface ILatestState {
  balanceLocked: TokenState;
  balancePooled: TokenState;
  sellRate: TokenState;
  currentRate: TokenState;
  tvl: TokenState;
  supply: TokenState;
  spendRate: TokenState;
}

export interface ICandle {
  currentRate: number;
  date: any;
  sellRate: number;
  tvl: number;
}

export interface ILineChartData {
  candles: Array<ICandle>;
  latestState: ILatestState;
}
