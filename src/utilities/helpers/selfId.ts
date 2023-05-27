import { Caip10Link } from "@ceramicnetwork/stream-caip10-link";
import { Core } from "@self.id/core";

export type AlsoKnownAsAccount = {
  host: string;
  id: string;
  protocol: string;
};

export type SelfIdProfile = {
  accounts?: AlsoKnownAsAccount[];
  address?: string;
  background?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
  description?: string;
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
  tags?: string[];
  name?: string;
  image?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
  metoken?: {
    address?: string;
    name?: string;
    symbol?: string;
  };
  url?: string;
};

// const getBasicProfile = async (ceramicNodeUrl: any, did: any) => {
//   const core = new Core({ ceramic: ceramicNodeUrl });

//   const res = await core.get("basicProfile", did);
//   return res;
// };

export const getSelfIdProfile = async (address: string): Promise<SelfIdProfile | undefined> => {
  const ceramicNodeUrl = process.env.NEXT_PUBLIC_CERAMIC_NODE_URL || "testnet-clay";
  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;
  if (!address) return undefined;
  try {
    const core = new Core({ ceramic: ceramicNodeUrl });
    const did = `${address}@eip155:${chainId}`;
    const link = await Caip10Link.fromAccount(core.ceramic, did);
    if (link.did) {
      const basicProfile = await core.get("basicProfile", link.did);
      let profile = { did: did, ...basicProfile };
      return profile as SelfIdProfile;
    }
    return undefined;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    return undefined;
  }
};
