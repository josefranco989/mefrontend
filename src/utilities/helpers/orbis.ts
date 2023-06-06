import { Orbis } from "@orbisclub/orbis-sdk";
// import {
//   copyCeramicProfileData,
//   getUserAttribute,
//   setUserAttribute,
// } from 'api/usersApi';
import { IOrbisProfile } from "utilities/types/orbis";
import { providers } from "ethers";
import { IOrbisFollowers, IOrbisFollowing } from "contexts/Orbis/types";
import { getMigrationStatus as getMigrationStatusApi } from "api/users";

const orbis = new Orbis();

export const getOrbisProfileByUsername = async (
  username: string,
): Promise<IOrbisProfile | undefined> => {
  const getResponse = await orbis.getProfilesByUsername(username);
  if (getResponse.status !== 200) return undefined;
  return getResponse.data[0].details.profile as IOrbisProfile;
};

export const getOrbisDidByAddress = async (address: string): Promise<string | undefined> => {
  const didResponse = await orbis.getDids(address);
  if (didResponse.status !== 200 || didResponse.data.length === 0) return undefined;
  return didResponse.data[0].did;
};

export const getOrbisProfileByDid = async (did: string): Promise<IOrbisProfile | undefined> => {
  const getResponse = await orbis.getProfile(did);
  if (getResponse.status !== 200) return undefined;
  const profile = getResponse.data.details.profile as IOrbisProfile;
  return profile;
};

export const getOrbisProfileByAddress = async (
  address: string,
): Promise<IOrbisProfile | undefined> => {
  const didResponse = await orbis.getDids(address);
  if (didResponse.status !== 200 || didResponse.data.length === 0) return undefined;
  const profile = didResponse.data[0].details.profile as IOrbisProfile;
  return profile;
};

export const getObrisFollowingByAddress = async (address: string) => {
  const did = await getOrbisDidByAddress(address);
  const { data, status } = await orbis.getProfileFollowing(did);
  if (status === 200) return data as IOrbisFollowing[];
  else return undefined;
};

export const getObrisFollowersByAddress = async (address: string) => {
  const did = await getOrbisDidByAddress(address);
  const { data, status } = await orbis.getProfileFollowers(did);
  if (status === 200) return data as IOrbisFollowers[];
  else return undefined;
};

export const getOrbisData = async (address: string) => {
  const didResponse = await orbis.getDids(address);
  if (didResponse.status !== 200 || didResponse.data.length === 0) return undefined;
  const profile = didResponse.data[0].details.profile as IOrbisProfile;
  const did = didResponse.data[0].did;
  const { data: followings } = await orbis.getProfileFollowing(did);
  const { data: followers } = await orbis.getProfileFollowers(did);
  return {
    profile,
    followers: followers as IOrbisFollowers[],
    followings: followings as IOrbisFollowing[],
  };
};

export const connectOrbis = async (
  rawProvider: providers.Provider,
): Promise<{ profile: IOrbisProfile; did: string } | undefined> => {
  const storedRes = await orbis.isConnected();
  if (storedRes.status === 200) {
    const profile = storedRes.details.profile as IOrbisProfile;
    const did = storedRes.did as string;
    return { profile, did };
  }
  const res = await orbis.connect_v2({
    provider: rawProvider,
  });
  const profile = res.details.profile as IOrbisProfile;
  const did = res.did;
  return { profile, did };
};

// export const setMigrationStatus = async (migrated = true): Promise<boolean> => {
//   const response = await setUserAttribute('hasMigrated', migrated);
//   const result = await response.json();
//   return result.success === true;
// };

export const getMigrationStatus = async (address: string): Promise<boolean> => {
  const migrationStatus = await getMigrationStatusApi(address);
  return migrationStatus;
};

// export const getMigrationStatus = async (address: string): Promise<boolean> => {
//   const response = await getUserAttribute(address, 'hasMigrated');
//   const attributeJson = await response.json();
//   if (attributeJson.msg === 'No attribute found') return false;
//   return attributeJson['hasMigrated'] as boolean;
// };

// export const updateUserProfileInDb = async (profilePayload: IOrbisProfile): Promise<boolean> => {
//   const response = await copyOrbisProfileData(profilePayload);
//   if (response.status === 200) return true;
//   return false;
// };
