import { getTypedData, login } from "api/auth";
import { TokenService } from "api/token";
import { getProfile } from "api/users";
import { useOrbisContext } from "contexts/Orbis";
import { IOrbisFollowers, IOrbisFollowing } from "contexts/Orbis/types";
import { useWallet } from "hooks/useWallet";
import { FC, ReactNode, createContext, useContext, useEffect, useState } from "react";
import { clearLocalStorage, getOrbisData } from "utilities/helpers";
import { IOrbisProfile, IPublicProfile } from "utilities/types";
import { Connector } from "wagmi";

interface IAuthContext {
  connectWallet: (connector: Connector, chainId: number) => Promise<void>;
  disconnectWallet: () => Promise<void>;
  updateProfile: (newProfile: Partial<IOrbisProfile>) => Promise<void>;
  publicProfile: IPublicProfile | undefined;
  orbisProfile: IOrbisProfile | undefined;
  loading: boolean;
  isConnected: boolean;
  hasMigrated: boolean;
  followers: IOrbisFollowers[] | undefined;
  followings: IOrbisFollowing[] | undefined;
}

export const AuthContext = createContext<IAuthContext>({
  connectWallet: async (connector: Connector) => {},
  disconnectWallet: async () => {},
  updateProfile: async (newProfile: Partial<IOrbisProfile>) => {},
  publicProfile: undefined,
  orbisProfile: undefined,
  loading: false,
  isConnected: false,
  hasMigrated: false,
  followers: undefined,
  followings: undefined,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const {
    connectAsync,
    signTypedDataAsync,
    disconnectAsync,
    signer,
    address,
    isConnected: walletConencted,
  } = useWallet();
  const { updateOrbisPorifle, isConnected: orbisConnected, connect } = useOrbisContext();

  const [isConnected, setIsConnected] = useState(false);
  const [publicProfile, setPublicProfile] = useState<IPublicProfile>();
  const [orbisProfile, setOrbisProfile] = useState<IOrbisProfile>();
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);
  const [hasMigrated, setHasMigrated] = useState(false);
  const [loading, setLoading] = useState(false);

  const connectWallet = async (connector: Connector, chainId: number) => {
    try {
      setLoading(true);
      const {
        account: address,
        chain: { unsupported },
      } = await connectAsync({ connector, chainId });
      if (unsupported) {
        // toastSnackMessage({
        //   message: `You are connected to an unsupported chain. Please switch to Goerli and try again.`,
        // });
        // logout();
        // return EMPTY_LOGIN_RESPONSE;
      }
      const typedData = await getTypedData(address);
      const signature = await signTypedDataAsync(typedData);
      const loginResponse = await login(address.toLowerCase(), signature);
      const { user, tokens } = loginResponse;
      TokenService.setLocalAccessToken(tokens.accessToken);
      TokenService.setLocalRefreshToken(tokens.refreshToken);
      setPublicProfile(user.publicProfile);
      console.log("before");
      const data = await getOrbisData(address);
      const { hasMigrated: _hasMigrated } = user.attributes;
      if (data && _hasMigrated) {
        const { profile: _profile, followings: _followings, followers: _followers } = data;
        setOrbisProfile(_profile);
        setFollowers(_followers);
        setFollowings(_followings);
        setHasMigrated(!!_hasMigrated);
        setIsConnected(true);
      }
      setLoading(false);
    } catch (error) {
      console.log("There was an error: ", error);
      disconnectWallet();
      setLoading(false);
      setIsConnected(false);
    }
  };

  const disconnectWallet = async () => {
    clearLocalStorage();
    setOrbisProfile(undefined);
    setFollowers([]);
    setFollowings([]);
    setIsConnected(false);
    await disconnectAsync();
  };

  const updateProfile = async (newProfile: Partial<IOrbisProfile>) => {
    if (!signer) return;
    if (!orbisConnected) {
      await connect(signer);
      return;
    }
    if (!orbisProfile || !orbisConnected) return;
    const data: IOrbisProfile = {
      ...orbisProfile,
      address: newProfile.address || orbisProfile?.address || "",
      ens: newProfile.ens || orbisProfile?.ens || "",
      username: newProfile.username || orbisProfile?.username || "",
      description: newProfile.description || orbisProfile?.description || "",
      pfp: newProfile.pfp || orbisProfile?.pfp || "",
      cover: newProfile.cover || orbisProfile?.cover || "",
      services: newProfile.services || orbisProfile?.services || [],
    };
    await updateOrbisPorifle(data);
    // TODO Update orbis profile
  };

  useEffect(() => {
    if (!walletConencted || !address) return;
    (async () => {
      setLoading(true);
      try {
        const user = await getProfile();
        setPublicProfile(user.publicProfile);
        const { hasMigrated: _hasMigrated } = user.attributes;
        const data = await getOrbisData(address);
        if (data && _hasMigrated) {
          const { profile: _profile, followings: _followings, followers: _followers } = data;
          setOrbisProfile(_profile);
          setFollowers(_followers);
          setFollowings(_followings);
          setHasMigrated(!!_hasMigrated);
          setIsConnected(true);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [walletConencted, address]);

  return (
    <AuthContext.Provider
      value={{
        connectWallet,
        disconnectWallet,
        updateProfile,
        orbisProfile,
        publicProfile,
        isConnected,
        loading,
        hasMigrated,
        followers,
        followings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
