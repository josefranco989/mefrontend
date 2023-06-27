import { CeramicProfile } from "contexts/Ceramic/types";
import { getOrbisProfileByAddress } from "utilities/helpers";
import { getResolvedAddress } from "web3/helpers";

type useOrbisProfileDetails = {
  orbisProfile: CeramicProfile | undefined;
};

export const fetchOrbisProfile = async (address: string): Promise<useOrbisProfileDetails> => {
  if (!address) return { orbisProfile: {} };

  try {
    const reslovedAddress = await getResolvedAddress(address);
    const prof = await getOrbisProfileByAddress(reslovedAddress);
    return { orbisProfile: prof };
  } catch (e) {
    console.log("ERROR WITH ORBIS PROFILE: ", e);
    return { orbisProfile: {} };
  }
};
