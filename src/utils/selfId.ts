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
