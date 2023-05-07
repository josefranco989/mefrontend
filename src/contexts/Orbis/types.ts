import { Signer } from "ethers";
import { IOrbisProfile, IService, PromiseFunction } from "utilities/types";
import { KeyValuePair } from "utilities/types";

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

export interface IOrbisContext {
  connect: (signer: Signer) => Promise<void>;
  disconnect: PromiseFunction;
  updateOrbisPorifle: (newProfile: IOrbisProfile) => Promise<boolean>;
  onFollow: (did: string) => Promise<boolean>;
  onUnfollow: (did: string) => Promise<boolean>;
  profile: IOrbisProfile | undefined;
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
