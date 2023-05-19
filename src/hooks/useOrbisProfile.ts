import { getMigrationStatus } from "api/users";
import { CeramicProfile } from "contexts/Ceramic/types";
import { getOrbisProfileByAddress } from "utilities/helpers";
import { getResolvedAddress } from "web3/helpers";

type useOrbisProfileDetails = {
  orbisProfile: CeramicProfile | undefined;
};

export const fetchOrbisProfile = async (address: string): Promise<useOrbisProfileDetails> => {
  if (!address) return { orbisProfile: {} };

  try {
    console.log("ORBIS PROFILE FEWTCHING...");
    const reslovedAddress = await getResolvedAddress(address);
    console.log("FOR: ", reslovedAddress);
    const status = await getMigrationStatus(reslovedAddress);
    let profile: CeramicProfile | undefined;
    if (status) {
      profile = await getOrbisProfileByAddress(address);
    }
    return { orbisProfile: profile };
  } catch (e) {
    console.log("ERROR WITH ORBIS PROFILE: ", e);
    return { orbisProfile: {} };
  }
};
