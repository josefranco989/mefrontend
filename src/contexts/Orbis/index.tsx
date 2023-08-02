import { Orbis } from "@orbisclub/orbis-sdk";
import { useWallet } from "hooks/useWallet";
import { ReactNode, createContext, useCallback, useContext, useEffect, useState } from "react";
import { IOrbisProfile, KeyValuePair } from "utilities/types";

import { IOrbisContext, IOrbisFollowers, IOrbisFollowing } from "./types";
import { setUserAttribute } from "api/users";
import { getOrbisDidByAddress } from "utilities/helpers";

export const OrbisContext = createContext<IOrbisContext>({
  connect: async () => undefined,
  disconnect: async () => undefined,
  updateOrbisPorifle: async () => false,
  // eslint-disable-next-line
  onFollow: async (did: string) => false,
  // eslint-disable-next-line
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

interface OrbisProfileProviderProps {
  children: ReactNode;
}

export const OrbisProfileProvider: React.FC<OrbisProfileProviderProps> = ({ children }) => {
  const { address, signer } = useWallet();
  // TODO Remove profile from here, profile is used from auth provider.
  const [profile, setProfile] = useState<IOrbisProfile>();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  // TODO Remove migrationStatus from here, migrationStatus is used from auth provider, check if migrationStatus is being used from here in the app.
  const [migrationStatus, setMigrationStatus] = useState(true);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);
  const [userDid, setUserDid] = useState<string>();

  const connect = useCallback(async () => {
    try {
      setIsConnecting(true);
      const storedRes = await orbis.isConnected();
      if (storedRes.status === 200) {
        const profile = storedRes.details.profile as IOrbisProfile;
        setProfile(profile);
        setIsConnected(true);
        return;
      }
      const res = await orbis.connect_v2({
        provider: signer,
      });
      if (res.status !== 200) {
        setErrors(_errors => ({
          ..._errors,
          connect: "Failed to connect to Orbis",
        }));
        setIsConnecting(false);
        return;
      }
      const profile = res.details.profile as IOrbisProfile;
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

  const updateOrbisPorifle = useCallback(
    async (newProfile: IOrbisProfile) => {
      if (!isConnected) return false;
      try {
        setIsUpdating(true);
        const updateResponse = await orbis.updateProfile(newProfile);
        if (updateResponse.status !== 200) {
          setErrors(_errors => ({
            ..._errors,
            update: "Failed to update Orbis profile",
          }));
          setIsUpdating(false);
          return false;
        }
        setProfile(newProfile);
        if (!migrationStatus) {
          const status = await setUserAttribute<boolean>("hasMigrated", true);
          setMigrationStatus(status);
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
    [migrationStatus, isConnected],
  );

  // Gets did of the user being followed
  const onFollow = useCallback(
    async (did: string) => {
      if (!isConnected) return false;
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
    [userDid, isConnected],
  );

  // Gets did of the user being unfollowed
  const onUnfollow = useCallback(
    async (did: string) => {
      if (!isConnected) return false;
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
    [userDid, isConnected],
  );

  // Load followers and followings when orbis is connected.
  useEffect(() => {
    if (!isConnected || !address) return;
    const fetchOrbisDetails = async () => {
      await connect();
      const did = await getOrbisDidByAddress(address);
      setUserDid(did);
      const { data: following, status: followingStatus } = await orbis.getProfileFollowing(did);
      const { data: followers, status: followersStatus } = await orbis.getProfileFollowers(did);
      if (followingStatus === 200) setFollowings(following);
      if (followersStatus === 200) setFollowers(followers);
    };
    fetchOrbisDetails();
    // eslint-disable-next-line
  }, [isConnected]);

  // When wallet is connected, check if Orbis already has a stored signature and connect.
  useEffect(() => {
    if (!address) return;
    const fetchOrbisDetails = async () => {
      const storedRes = await orbis.isConnected();
      if (storedRes.status === 200) {
        const profile = storedRes.details.profile as IOrbisProfile;
        setProfile(profile);
        setIsConnected(true);
        return;
      }
    };
    fetchOrbisDetails();
    // eslint-disable-next-line
  }, [address]);

  const loading = isConnecting || isUpdating;

  return (
    <OrbisContext.Provider
      value={{
        connect,
        disconnect,
        updateOrbisPorifle,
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
    </OrbisContext.Provider>
  );
};

export const useOrbisContext = (): IOrbisContext => useContext(OrbisContext);
