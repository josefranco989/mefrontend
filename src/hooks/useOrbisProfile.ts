import { CeramicProfile } from "contexts/Ceramic/types";
import { getOrbisProfileByAddress, getMigrationStatus } from "utilities/helpers";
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
    // console.log(reslovedAddress)
    // const status = await getMigrationStatus(reslovedAddress);
    // let profile: CeramicProfile | undefined;
    // if (status) {
    //   profile = await getOrbisProfileByAddress(reslovedAddress);
    // }
    // return { orbisProfile: profile };
  } catch (e) {
    console.log("ERROR WITH ORBIS PROFILE: ", e);
    return { orbisProfile: {} };
  }
};
