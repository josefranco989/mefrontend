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

// export const handleGetProfile = async (
//   address: string,
// ): Promise<SelfIdProfile | null> => {
//   ensureCacheExists();
//   const cachedProfile = getCachedProfile(address);
//   if (cachedProfile) {
//     return cachedProfile;
//   }
//   const newProfile = await fetchProfile(address);
//   if (newProfile) {
//     cacheProfile(newProfile, address);
//   }
//   return newProfile;
// };

// import { Caip10Link } from "@ceramicnetwork/stream-caip10-link";
// import { Core } from "@self.id/core";
// import { ConnectNetwork } from "@self.id/web";
// import { fetchUserProfile } from "api/usersApi";
// import { DID } from "dids";
// import { providers } from "ethers";

// const ceramicNodeUrl = NEXT_PUBLIC_CERAMIC_NODE_URL || "";
// const ceramicNetwork =
//   (NEXT_PUBLIC_CERAMIC_NETWORK as ConnectNetwork) || ("testnet-clay" as ConnectNetwork);

// export const authenticateDid = async (
//   address: string,
//   provider: providers.Provider | null | undefined,
// ): // eslint-disable-next-line @typescript-eslint/no-explicit-any
// Promise<{ client: any; did: DID } | null | void> => {
//   if (!provider) return null;

//   const authProvider = new EthereumAuthProvider(provider, address);
//   try {
//     const selfId = await SelfID.authenticate({
//       authProvider: authProvider,
//       ceramic: ceramicNodeUrl,
//       // Make sure the `ceramic` and `connectNetwork` parameter connect to the same network
//       connectNetwork: ceramicNetwork,
//     });
//     const client = selfId.client;
//     const did = selfId.did;

//     const link = await Caip10Link.fromAccount(
//       client.ceramic,
//       `${address}@eip155:${NEXT_PUBLIC_CHAIN_ID}`,
//       {},
//     );
//     if (!link.did || link.did !== did.id) {
//       await link.setDid(did, authProvider, {});
//     }
//     return { client, did };
//   } catch (err) {
//     // eslint-disable-next-line no-console
//     console.error(err);
//     return null;
//   }
// };

// export const getBasicProfile = async (did: string): Promise<SelfIdProfile | null> => {
//   const core = new Core({ ceramic: ceramicNodeUrl });
//   return core.get("basicProfile", did);
// };

// export const getAlsoKnownAs = async (
//   did: string,
// ): Promise<{ accounts: AlsoKnownAsAccount[] } | null> => {
//   const core = new Core({ ceramic: ceramicNodeUrl });
//   return core.get("alsoKnownAs", did);
// };

// export const setBasicProfile = async (
//   client: WebClient,
//   did: DID,
//   values: SelfIdProfile,
//   address?: string,
// ): Promise<unknown> => {
//   const selfId = new SelfID({ client });
//   const streamId = await selfId.set("basicProfile", values);
//   if (streamId && address) {
//     cacheProfile(values, address);
//   }
//   return streamId;
// };

// export const get3boxProfile = async (address: string): Promise<SelfIdProfile | null> => {
//   try {
//     const response = await fetch(`https://ipfs.3box.io/profile?address=${address}`);
//     if (response.status === 404) {
//       // eslint-disable-next-line no-console
//       console.warn("Profile does not exist");
//       return null;
//     }

//     const boxProfile = response.json();
//     return boxProfile;
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.warn(error);
//     return null;
//   }
// };

// const getBasicProfile = async (ceramicNodeUrl: any, did: any) => {
//   const core = new Core({ ceramic: ceramicNodeUrl });

//   const res = await core.get("basicProfile", did);
//   return res;
// };

// const getAlsoKnownAs = async (ceramicNodeUrl: any, did: any) => {
//   const core = new Core({ ceramic: ceramicNodeUrl });

//   const res = await core.get("alsoKnownAs", did);
//   return res?.accounts;
// };

// const getCryptoAccounts = async (ceramicNodeUrl: any, did: any) => {
//   const core = new Core({ ceramic: ceramicNodeUrl });

//   const res = await core.get("cryptoAccounts", did);
//   return res;
// };

// export const fetchProfile = async (address: string) => {
//   const ceramicNodeUrl = process.env.NEXT_PUBLIC_CERAMIC_NODE_URL || "testnet-clay";
//   const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;
//   if (!address) return null;
//   try {
//     const core = new Core({ ceramic: ceramicNodeUrl });
//     const did = `${address}@eip155:5`;
//     const link = await Caip10Link.fromAccount(core.ceramic, did);
//     if (link.did) {
//       const basicProfile = await getBasicProfile(ceramicNodeUrl, link.did);
//       let profile = { did: did, ...basicProfile };
//       // const accounts = await getAlsoKnownAs(ceramicNodeUrl, link.did);
//       // const cryptoAccounts = await getCryptoAccounts(ceramicNodeUrl, link.did);
//       return profile;
//       // if (profile) {
//       //   if (accounts) {
//       //     profile = { ...profile, accounts };
//       //   }
//       //   if (cryptoAccounts) {
//       //     profile = { ...profile, cryptoAccounts };
//       //   }
//       //   return profile;
//       // }
//     }
//     return null;
//   } catch (err) {
//     // eslint-disable-next-line no-console
//     console.error(err);
//   }
// };

// export const fetchProfile = async (address: string): Promise<SelfIdProfile | null> => {
//   if (!address) return null;
//   try {
//     // const profile = await fetchUserProfile(address);
//     // if (profile) {
//     //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     //   return profile;
//     // }
//     console.log(ceramicNodeUrl);
//     const core = new Core({ ceramic: ceramicNodeUrl });
//     const link = await Caip10Link.fromAccount(
//       core.ceramic,
//       `${address}@eip155:${NEXT_PUBLIC_CHAIN_ID}`,
//     );
//     console.log(link.did);
//     if (link.did) {
//       const profile = await getBasicProfile(link.did);
//       const accounts = await getAlsoKnownAs(link.did);
//       console.log(profile, accounts);
//       if (profile) {
//         if (accounts) {
//           profile.accounts = accounts.accounts;
//         }
//         return profile;
//       }
//     }
//     return null;
//   } catch (err) {
//     // eslint-disable-next-line no-console
//     console.error(err);
//     return null;
//   }
// };

// export const cacheProfile = (newProfile: SelfIdProfile, address: string): void => {
//   const oldCache = window.sessionStorage.getItem("3BoxProfiles");
//   let profileCache;
//   if (oldCache) profileCache = JSON.parse(oldCache);
//   const newCache = JSON.stringify({
//     ...profileCache,
//     [address]: newProfile,
//   });
//   try {
//     window.sessionStorage.setItem("3BoxProfiles", newCache);
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.log("Session storage is full");
//     // eslint-disable-next-line no-console
//     console.log("clearing session storage");
//     sessionStorage.clear();
//   }
// };

// export const getCachedProfile = (address: string): SelfIdProfile | false => {
//   const oldCache = window.sessionStorage.getItem("3BoxProfiles");
//   if (oldCache) {
//     const profileData = JSON.parse(oldCache) as {
//       [key: string]: SelfIdProfile;
//     };
//     return profileData[address] ? profileData[address] : false;
//   } else return false;
// };

// export const ensureCacheExists = (): boolean => {
//   const cacheExists = window.sessionStorage.getItem("3BoxProfiles");
//   if (cacheExists) {
//     return true;
//   }
//   try {
//     window.sessionStorage.setItem("3BoxProfiles", JSON.stringify({}));
//     return false;
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.log("Sessions storage is full");
//     // eslint-disable-next-line no-console
//     console.log("clearing sessions storage");
//     sessionStorage.clear();
//     return false;
//   }
// };

// export const handleGetProfile = async (address: string): Promise<SelfIdProfile | null> => {
//   ensureCacheExists();
//   const cachedProfile = getCachedProfile(address);
//   if (cachedProfile) {
//     return cachedProfile;
//   }
//   const newProfile = await fetchProfile(address);
//   if (newProfile) {
//     cacheProfile(newProfile, address);
//   }
//   return newProfile;
// };
