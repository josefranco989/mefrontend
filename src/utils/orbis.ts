import { Orbis } from "@orbisclub/orbis-sdk";
import { copyCeramicProfileData, getUserAttribute, setUserAttribute } from "api/usersApi";
import { CeramicProfile } from "contexts/Ceramic/types";
import { providers } from "ethers";

const orbis = new Orbis();

export const getCeramicProfileByUsername = async (
  username: string,
): Promise<CeramicProfile | undefined> => {
  const getResponse = await orbis.getProfilesByUsername(username);
  if (getResponse.status !== 200) return undefined;
  return getResponse.data[0].details.profile as CeramicProfile;
};

export const getOrbisDidByAddress = async (address: string): Promise<string | undefined> => {
  const didResponse = await orbis.getDids(address);
  if (didResponse.status !== 200 || didResponse.data.length === 0) return undefined;
  return didResponse.data[0].did;
};

export const getCeramicProfileByDid = async (did: string): Promise<CeramicProfile | undefined> => {
  const getResponse = await orbis.getProfile(did);
  if (getResponse.status !== 200) return undefined;
  const profile = getResponse.data.details.profile as CeramicProfile;
  return profile;
};

export const getCeramicProfileByAddress = async (
  address: string,
): Promise<CeramicProfile | undefined> => {
  const didResponse = await orbis.getDids(address);
  if (didResponse.status !== 200 || didResponse.data.length === 0) return undefined;
  const profile = didResponse.data[0].details.profile as CeramicProfile;
  return profile;
};

export const connectOrbis = async (
  rawProvider: providers.Provider,
): Promise<{ profile: CeramicProfile; did: string } | undefined> => {
  const storedRes = await orbis.isConnected();
  if (storedRes.status === 200) {
    const profile = storedRes.details.profile as CeramicProfile;
    const did = storedRes.did as string;
    return { profile, did };
  }
  const res = await orbis.connect_v2({
    provider: rawProvider,
  });
  const profile = res.details.profile as CeramicProfile;
  const did = res.did;
  return { profile, did };
};

export const setMigrationStatus = async (migrated = true): Promise<boolean> => {
  const response = await setUserAttribute("hasMigrated", migrated);
  const result = await response.json();
  return result.success === true;
};

export const getMigrationStatus = async (address: string): Promise<boolean> => {
  const response = await getUserAttribute(address, "hasMigrated");
  const attributeJson = await response.json();
  if (attributeJson.msg === "No attribute found") return false;
  return attributeJson["hasMigrated"] as boolean;
};

export const updateUserProfileInDb = async (profilePayload: CeramicProfile): Promise<boolean> => {
  const response = await copyCeramicProfileData(profilePayload);
  if (response.status === 200) return true;
  return false;
};
