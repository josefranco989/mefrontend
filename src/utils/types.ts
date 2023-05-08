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
  background?: {
    original?: {
      height: number;
      width: number;
      src: string;
      mimeType: string;
    };
  };
  image?: {
    original?: {
      height: number;
      width: number;
      src: string;
      mimeType: string;
    };
  };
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
