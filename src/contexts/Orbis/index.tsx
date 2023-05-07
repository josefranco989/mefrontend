import { Orbis } from "@orbisclub/orbis-sdk";
import { useWallet } from "hooks/useWallet";
import { ReactNode, createContext, useCallback, useContext, useEffect, useState } from "react";
// import {
//   getMigrationStatus,
//   getOrbisDidByAddress,
//   setMigrationStatus as setMigrationStatusApi,
//   updateUserProfileInDb,
// } from "utilities/helpers";
import { IOrbisProfile, KeyValuePair } from "utilities/types";

import { IOrbisContext, IOrbisFollowers, IOrbisFollowing } from "./types";
import { Connector } from "wagmi";
import { EthereumProvider } from "@walletconnect/ethereum-provider";

export const OrbisContext = createContext<IOrbisContext>({
  connect: async () => undefined,
  disconnect: async () => undefined,
  updateOrbisPorifle: async () => false,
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

interface OrbisProfileProviderProps {
  children: ReactNode;
}

export const OrbisProfileProvider: React.FC<OrbisProfileProviderProps> = ({ children }) => {
  const { address, isConnected: walletConnected, connectedConnector } = useWallet();
  const [profile, setProfile] = useState<IOrbisProfile>();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [migrationStatus, setMigrationStatus] = useState(true);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);
  const [userDid, setUserDid] = useState<string>();

  const getProvider = async (connector: Connector<any, any, any> | undefined) => {
    if (!connector) return null;
    if (connector?.id === "metaMask") return window.ethereum;
    const provider = await EthereumProvider.init({
      projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_ID || "",
      chains: [5],
      showQrModal: true,
    });
    await provider.enable();
    return provider;
  };

  const connect = useCallback(
    async (connector: any) => {
      try {
        setIsConnecting(true);
        const storedRes = await orbis.isConnected();
        if (storedRes.status === 200) {
          const profile = storedRes.details.profile as IOrbisProfile;
          setProfile(profile);
          setIsConnected(true);
          return;
        }
        const _provider = await getProvider(connector);
        const res = await orbis.connect_v2({
          provider: _provider,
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
    },
    [orbis, connectedConnector],
  );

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
      if (!address) return false;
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
        // if (!migrationStatus) {
        //   const status = await setMigrationStatusApi();
        //   setMigrationStatus(status);
        // } else {
        //   await updateUserProfileInDb(newProfile);
        // }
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
    if (!address || !walletConnected) return;
    const load = async () => {
      // const status = await getMigrationStatus(address);
      // if (status) {
      // await connect();
      //   const did = await getOrbisDidByAddress(address);
      //   setUserDid(did);
      //   const { data: following, status: followingStatus } =
      //     await orbis.getProfileFollowing(did);
      //   const { data: followers, status: followersStatus } =
      //     await orbis.getProfileFollowers(did);
      //   if (followingStatus === 200) setFollowings(following);
      //   if (followersStatus === 200) setFollowers(followers);
      // }
      // setMigrationStatus(status);
    };
    load();
    // eslint-disable-next-line
  }, [walletConnected, address]);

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
