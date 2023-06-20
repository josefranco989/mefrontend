import { KeyValuePair, PromiseFunction } from "utils/types";

interface IServiceInput {
  name: string;
  description: string;
  cost: number;
  token: string;
}

interface IService extends IServiceInput {
  id: string;
}

export type AlsoKnownAsAccount = {
  host: string;
  id: string;
  protocol: string;
};

export type CeramicProfile = {
  // Schema for Orbis
  pfp?: string;
  cover?: string;
  username?: string;
  description?: string;
  // Older schema
  address?: string;
  name?: string;
  tags?: string[];
  url?: string;
  ens?: string;
  accounts?: AlsoKnownAsAccount[];
  image?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
  background?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
  following?:
    | {
        caip10: string;
        name?: string;
        image?: {
          original: {
            src: string;
            mimeType: string;
            height: number;
            width: number;
          };
        };
      }[];
  metoken?: {
    address?: string;
    name?: string;
    symbol?: string;
  };
  services?: IService[];
};

export interface ICeramicContext {
  connect: PromiseFunction;
  disconnect: PromiseFunction;
  // eslint-disable-next-line
  updateCeramicPorifle: (newProfile: Partial<CeramicProfile>) => Promise<boolean>;
  // eslint-disable-next-line
  onFollow: (did: string) => Promise<boolean>;
  // eslint-disable-next-line
  onUnfollow: (did: string) => Promise<boolean>;
  profile: CeramicProfile | undefined;
  errors: KeyValuePair<string>;
  loading: boolean;
  migrationStatus: boolean;
  isConnected: boolean;
  isConnecting: boolean;
  followings: IOrbisFollowing[];
  followers: IOrbisFollowers[];
  did?: string;
}

export interface IOrbisFollowing {
  details: {
    did: string;
    metadata: {
      address: string;
      ensName?: string;
    };
    profile: CeramicProfile;
  };
}

export interface IOrbisFollowers {
  details: {
    did: string;
    metadata: {
      address: string;
      ensName?: string;
    };
    profile: CeramicProfile;
  };
}
