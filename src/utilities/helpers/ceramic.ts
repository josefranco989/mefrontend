import { getOrbisProfileByAddress } from "./orbis";
import { getSelfIdProfile } from "./selfId";

export const getCeramicProfile = async (address: string, hasMigrated: boolean) => {
  if (hasMigrated) return await getOrbisProfileByAddress(address);
  return await getSelfIdProfile(address);
};
