import { FC, ReactNode, createContext, useContext, useEffect, useState } from "react";
import { getTypedData, login } from "api/auth";
import { TokenService } from "api/token";
import {
  getProfile,
  updateProfile as updateProfileApi,
  updateSettings as updateSettingsApi,
  initializeProfile as initializeProfileApi,
} from "api/users";
import { IInitializeUserArgs, ISettings, IUpdateSettingsArgs } from "api/users/types";
import { useOrbisContext } from "contexts/Orbis";
import { IOrbisFollowers, IOrbisFollowing } from "contexts/Orbis/types";
import { useXmtp } from "contexts/Xmtp";
import { useWallet } from "hooks/useWallet";
import { clearLocalStorage, getOrbisData } from "utilities/helpers";
import { IOrbisProfile, IPublicProfile, IRole } from "utilities/types";
import { Connector } from "wagmi";
import { getOwnersMetoken } from "graphql/getMetoken";

const currentChainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;

interface IAuthContext {
  // eslint-disable-next-line
  connectWallet: (connector: Connector, chainId: number) => Promise<void>;
  disconnectWallet: () => Promise<void>;
  // eslint-disable-next-line
  updateProfile: (newProfile: Partial<IOrbisProfile>) => Promise<void>;
  // eslint-disable-next-line
  setProfileState: (newProfile: IOrbisProfile) => void;
  // eslint-disable-next-line
  initializeProfile: (newProfile: IInitializeUserArgs) => Promise<void>;
  // eslint-disable-next-line
  updateSettings: (payload: IUpdateSettingsArgs) => Promise<boolean>;
  publicProfile: IPublicProfile | undefined;
  orbisProfile: IOrbisProfile | undefined;
  loading: boolean;
  role: IRole;
  isConnected: boolean;
  hasMigrated: boolean;
  followers: IOrbisFollowers[] | undefined;
  followings: IOrbisFollowing[] | undefined;
  unreadMessages: number | undefined;
  settings: ISettings | undefined;
  userMeToken: IUserMeToken | null;
}

export const AuthContext = createContext<IAuthContext>({
  // eslint-disable-next-line
  connectWallet: async (connector: Connector) => {},
  disconnectWallet: async () => {},
  // eslint-disable-next-line
  updateProfile: async (newProfile: Partial<IOrbisProfile>) => {},
  // eslint-disable-next-line
  setProfileState: (newProfile: IOrbisProfile) => {},
  // eslint-disable-next-line
  initializeProfile: async (newProfile: IInitializeUserArgs) => {},
  // eslint-disable-next-line
  updateSettings: async (payload: IUpdateSettingsArgs) => {
    return false;
  },
  role: IRole.GUEST,
  publicProfile: undefined,
  orbisProfile: undefined,
  loading: false,
  isConnected: false,
  hasMigrated: false,
  followers: undefined,
  followings: undefined,
  unreadMessages: undefined,
  settings: undefined,
  userMeToken: null,
});

interface AuthProviderProps {
  children: ReactNode;
}

interface IUserMeToken {
  id: string;
  name: string | undefined;
  symbol: string | undefined;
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
  const [settings, setSettings] = useState<ISettings>();
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);
  const [hasMigrated, setHasMigrated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<IRole>(IRole.GUEST);
  // Logged User meToken:
  const [userMeToken, setUserMeToken] = useState<IUserMeToken | null>(null);
  // FIXME: Experimental
  const [unreadMessages, setUnreadMessages] = useState(0);
  const { connectXmtp, initXmtp, conversations } = useXmtp();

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
      // Make sure backend sends correct chain id
      const typedData = await getTypedData(address);
      const signature = await signTypedDataAsync(typedData);
      const loginResponse = await login(address.toLowerCase(), signature);
      const { user, tokens } = loginResponse;
      setRole(user.role);
      TokenService.setLocalAccessToken(tokens.accessToken);
      TokenService.setLocalRefreshToken(tokens.refreshToken);
      setPublicProfile(user.publicProfile);
      setSettings({
        messageThreshold: user.messageThreshold,
        gateToken: user.gateToken,
        email: user.email,
        notifications: user.notifications,
      });
      const data = await getOrbisData(address);
      const { hasMigrated: _hasMigrated } = user.attributes;

      const _userMeToken = await getOwnersMetoken(+chainId, address);
      if (_userMeToken) {
        setUserMeToken({
          id: _userMeToken.id,
          name: _userMeToken.name,
          symbol: _userMeToken.symbol,
        });
      }

      if (signer) {
        connectXmtp(signer);
        await initXmtp(signer);
        setUnreadMessages(conversations.length);
      }
      if (data && _hasMigrated) {
        const { profile: _profile, followings: _followings, followers: _followers } = data;
        setOrbisProfile(_profile);
        setFollowers(_followers);
        setFollowings(_followings);
        setHasMigrated(!!_hasMigrated);
      }
      setIsConnected(true);
      setLoading(false);
    } catch (error) {
      console.log("There was an error: ", error);
      disconnectWallet();
      setIsConnected(false);
      setLoading(false);
    }
  };

  const disconnectWallet = async () => {
    clearLocalStorage();
    setOrbisProfile(undefined);
    setFollowers([]);
    setFollowings([]);
    setUserMeToken(null);
    setIsConnected(false);
    await disconnectAsync();
  };

  const updateProfile = async (newProfile: Partial<IOrbisProfile>) => {
    if (!signer) return;
    if (!orbisConnected) {
      await connect(signer);
      return;
    }
    if (!orbisProfile || !orbisConnected || !publicProfile) return;
    const data: IOrbisProfile = {
      ...orbisProfile,
      address: newProfile.address || orbisProfile?.address || "",
      ens: newProfile.ens || orbisProfile?.ens || "",
      username: newProfile.username || orbisProfile?.username || "",
      description: newProfile.description || orbisProfile?.description || "",
      pfp: newProfile.pfp || orbisProfile?.pfp || "",
      github: newProfile.github !== undefined ? newProfile.github : orbisProfile?.github || "",
      twitter: newProfile.twitter !== undefined ? newProfile.twitter : orbisProfile?.twitter || "",
      cover: newProfile.cover || orbisProfile?.cover || "",
      services: newProfile.services || orbisProfile?.services || [],
    };
    await updateOrbisPorifle(data);
    await updateProfileApi(data);
    setOrbisProfile(data);
    setPublicProfile({
      ...publicProfile,
      username: data.username,
      description: data.description,
      pfp: data.pfp,
      cover: data.cover,
      github: data.github,
      twitter: data.twitter,
      services: data.services || [],
      ens: data.ens,
      metoken: publicProfile?.metoken,
    });
  };

  // ? Only needed until all users have migrated to Orbis
  const setProfileState = (newProfile: IOrbisProfile) => {
    const data: IOrbisProfile = {
      ...newProfile,
      address: newProfile.address || orbisProfile?.address || "",
      ens: newProfile.ens || orbisProfile?.ens || "",
      username: newProfile.username || orbisProfile?.username || "",
      description: newProfile.description || orbisProfile?.description || "",
      pfp: newProfile.pfp || orbisProfile?.pfp || "",
      cover: newProfile.cover || orbisProfile?.cover || "",
      services: newProfile.services || orbisProfile?.services || [],
    };
    setOrbisProfile(data);
    setHasMigrated(true);
  };

  const initializeProfile = async (newProfile: IInitializeUserArgs) => {
    if (!signer) return;
    if (!orbisConnected) {
      await connect(signer);
      return;
    }
    if (!orbisConnected || !publicProfile) return;
    const data: IOrbisProfile = {
      address: newProfile.address,
      ens: newProfile.ens || "",
      username: newProfile.username,
      description: newProfile.description,
      pfp: newProfile.pfp || "",
      github: newProfile.github || "",
      twitter: newProfile.twitter || "",
      cover: newProfile.cover || "",
      services: [],
      metoken: {
        address: newProfile.metoken?.address || "",
        name: newProfile.metoken?.name || "",
        symbol: newProfile.metoken?.symbol || "",
      },
    };
    await updateOrbisPorifle(data);
    await initializeProfileApi(newProfile);
    setOrbisProfile(data);
    setPublicProfile({
      ...publicProfile,
      ens: data.ens,
      username: data.username,
      description: data.description,
      pfp: data.pfp,
      cover: data.cover,
      github: data.github,
      twitter: data.twitter,
      services: [],
      metoken: {
        address: data.metoken.address,
        name: data.metoken.name,
        symbol: data.metoken.symbol,
      },
    });
  };

  const updateSettings = async (payload: IUpdateSettingsArgs) => {
    try {
      const updatedSettings = await updateSettingsApi(payload);
      setSettings(updatedSettings);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  useEffect(() => {
    if (!walletConencted || !address || loading) return;
    (async () => {
      setLoading(true);
      try {
        const user = await getProfile();
        setRole(user.role);
        setPublicProfile(user.publicProfile);
        const { hasMigrated: _hasMigrated } = user.attributes;
        const data = await getOrbisData(address);

        const _userMeToken = await getOwnersMetoken(+currentChainId, address);
        if (_userMeToken) {
          setUserMeToken({
            id: _userMeToken.id,
            name: _userMeToken.name,
            symbol: _userMeToken.symbol,
          });
        }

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
    // eslint-disable-next-line
  }, [walletConencted, address]);

  return (
    <AuthContext.Provider
      value={{
        connectWallet,
        disconnectWallet,
        updateProfile,
        initializeProfile,
        setProfileState,
        orbisProfile,
        updateSettings,
        publicProfile,
        isConnected,
        role,
        loading,
        hasMigrated,
        followers,
        followings,
        unreadMessages,
        settings,
        userMeToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
