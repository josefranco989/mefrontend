import { Orbis } from "@orbisclub/orbis-sdk";
import { useWallet } from "hooks/useWallet";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  getMigrationStatus,
  getOrbisDidByAddress,
  setMigrationStatus as setMigrationStatusApi,
  updateUserProfileInDb,
} from "utils/orbis";
import { KeyValuePair } from "utils/types";

import { CeramicProfile, ICeramicContext, IOrbisFollowers, IOrbisFollowing } from "./types";

export const CeramicContext = createContext<ICeramicContext>({
  connect: async () => undefined,
  disconnect: async () => undefined,
  updateCeramicPorifle: async () => false,
  onFollow: async (did: string) => false,
  onUnfollow: async (did: string) => false,
  profile: undefined,
  errors: {},
  loading: false,
  migrationStatus: false,
  isConnected: false,
  isConnecting: false,
  followings: [],
  followers: [],
  did: undefined,
});

const orbis = new Orbis();

export const CeramicProfileProvider: React.FC = ({ children }: any) => {
  // const { address, provider, isConnected: walletConnected } = useWallet();

  const { address, isConnected: walletConnected, signer } = useWallet();

  const [profile, setProfile] = useState<CeramicProfile>();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [migrationStatus, setMigrationStatus] = useState(true);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);
  const [userDid, setUserDid] = useState<string>();

  const connect = useCallback(async () => {
    console.log("inside callback CERAMIC:");
    // if (!provider) return;
    try {
      console.log("inside TRY callback CERAMIC:");

      setIsConnecting(true);
      const storedRes = await orbis.isConnected();
      console.log("storedRes: ", storedRes);
      if (storedRes.status === 200) {
        const profile = storedRes.details.profile as CeramicProfile;
        console.log("PROFILE >> ", profile);
        setProfile(profile);
        setIsConnected(true);
        return;
      }
      const res = await orbis.connect_v2({
        provider: signer,
      });
      console.log("NEW RES: ", res);
      if (res.status !== 200) {
        setErrors(_errors => ({
          ..._errors,
          connect: "Failed to connect to Orbis",
        }));
        setIsConnecting(false);
        return;
      }
      const profile = res.details.profile as CeramicProfile;
      setProfile(profile);
      setIsConnected(true);
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      setErrors(_errors => ({
        ..._errors,
        connection: "Failed to connect to Orbis",
      }));
    } finally {
      setIsConnecting(false);
    }
    // eslint-disable-next-line
  }, [orbis]);

  const disconnect = useCallback(async () => {
    if (!isConnected) return;
    const res = await orbis.logout();
    if (res.status !== 200) {
      setErrors(_errors => ({
        ..._errors,
        disconnect: "Failed to disconnect to Orbis",
      }));
      return;
    }
    setIsConnected(false);
    // eslint-disable-next-line
  }, [isConnected]);

  const updateCeramicPorifle = useCallback(
    async (newProfile: Partial<CeramicProfile>) => {
      if (!address) return false;
      try {
        setIsUpdating(true);
        const updateResponse = await orbis.updateProfile(newProfile);
        if (updateResponse.status !== 200) {
          setErrors(_errors => ({
            ..._errors,
            update: "Failed to update Ceramic profile",
          }));
          setIsUpdating(false);
          return false;
        }
        setProfile(newProfile);
        if (!migrationStatus) {
          const status = await setMigrationStatusApi();
          setMigrationStatus(status);
        } else {
          await updateUserProfileInDb(newProfile);
        }
        setIsUpdating(false);
        return true;
      } catch (error) {
        // eslint-disable-next-line
        console.log(error);
        setErrors(_errors => ({
          ..._errors,
          connection: "Failed to connect to Orbis",
        }));
        setIsUpdating(false);
        return false;
      }
    },
    // eslint-disable-next-line
    [migrationStatus, address],
  );

  // Gets did of the user being followed
  const onFollow = useCallback(
    async (did: string) => {
      const followResponse = await orbis.setFollow(did, true);
      const success = followResponse.status === 200;
      if (success) {
        setTimeout(async () => {
          const { data, status } = await orbis.getProfileFollowing(userDid);
          if (status === 200) setFollowings(data);
        }, 2000);
      }
      return success;
    },
    [userDid],
  );

  // Gets did of the user being unfollowed
  const onUnfollow = useCallback(
    async (did: string) => {
      const followResponse = await orbis.setFollow(did, false);
      const status = followResponse.status === 200;
      if (status) {
        setTimeout(async () => {
          const { data, status } = await orbis.getProfileFollowing(userDid);
          if (status === 200) setFollowings(data);
        }, 2000);
      }
      return status;
    },
    [userDid],
  );

  useEffect(() => {
    if (!address || address === "" || !walletConnected) return;
    const load = async () => {
      const status = await getMigrationStatus(address);
      if (status) {
        await connect();
        const did = await getOrbisDidByAddress(address);
        setUserDid(did);
        const { data: following, status: followingStatus } = await orbis.getProfileFollowing(did);
        const { data: followers, status: followersStatus } = await orbis.getProfileFollowers(did);
        if (followingStatus === 200) setFollowings(following);
        if (followersStatus === 200) setFollowers(followers);
      }
      setMigrationStatus(status);
    };
    load();
    // eslint-disable-next-line
  }, [walletConnected, address]);

  const loading = isConnecting || isUpdating;

  return (
    <CeramicContext.Provider
      value={{
        connect,
        disconnect,
        updateCeramicPorifle,
        onFollow,
        onUnfollow,
        did: userDid,
        followers,
        followings,
        profile,
        errors,
        loading,
        migrationStatus,
        isConnected,
        isConnecting,
      }}
    >
      {children}
    </CeramicContext.Provider>
  );
};

export const useCeramicContext = (): ICeramicContext => useContext(CeramicContext);
