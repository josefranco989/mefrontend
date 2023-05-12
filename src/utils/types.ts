export type MeTokenCardNew = {
  id: number;
  // cta: () => void;
  metoken: {
    address: string;
    symbol: string | undefined;
    tvl: {
      change: number;
      current: string | undefined;
    };
  };
  ownerName: string;
  ownerAddress: string;
  description: string;
  tags: string[];
  pfp: string;
  cover: string;
};

export type SimpleFunction = () => void;

export type PromiseFunction = () => Promise<void>;

export type onClickHandler = SimpleFunction | PromiseFunction;

export interface KeyValuePair<T> {
  [key: string]: T;
}

export interface INavItem {
  name: string;
  location: string;
  withAuth?: boolean;
  withMeToken?: boolean;
  hasNotification?: boolean;
}

export interface IChartData {
  date: Date;
  tvl: number;
}
