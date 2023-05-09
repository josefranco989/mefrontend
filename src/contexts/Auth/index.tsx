import { getTypedData, login } from "api/auth";
import { TokenService } from "api/token";
import { useOrbisContext } from "contexts/Orbis";
import { IOrbisFollowers, IOrbisFollowing } from "contexts/Orbis/types";
import { useWallet } from "hooks/useWallet";
import { FC, ReactNode, createContext, useContext, useState } from "react";
import { clearLocalStorage, getOrbisData } from "utilities/helpers";
import { IOrbisProfile, IPublicProfile } from "utilities/types";
import { Connector } from "wagmi";

interface IAuthContext {
  connectWallet: (connector: Connector, chainId: number) => Promise<void>;
  disconnectWallet: () => Promise<void>;
  updateProfile: (newProfile: Partial<IOrbisProfile>) => Promise<void>;
  publicProfile: IPublicProfile | undefined;
  orbisProfile: IOrbisProfile | undefined;
  followers: IOrbisFollowers[] | undefined;
  followings: IOrbisFollowing[] | undefined;
}

export const AuthContext = createContext<IAuthContext>({
  connectWallet: async (connector: Connector) => {},
  disconnectWallet: async () => {},
  updateProfile: async (newProfile: Partial<IOrbisProfile>) => {},
  publicProfile: undefined,
  orbisProfile: undefined,
  followers: undefined,
  followings: undefined,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const { connectAsync, signTypedDataAsync, disconnectAsync, signer, isConnected } = useWallet();
  const {
    disconnect: disconnectOrbis,
    updateOrbisPorifle,
    isConnected: orbisConnected,
  } = useOrbisContext();

  const [publicProfile, setPublicProfile] = useState<IPublicProfile>();
  const [orbisProfile, setOrbisProfile] = useState<IOrbisProfile>();
  const [followers, setFollowers] = useState<IOrbisFollowers[]>([]);
  const [followings, setFollowings] = useState<IOrbisFollowing[]>([]);

  const connectWallet = async (connector: Connector, chainId: number) => {
    try {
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
      const loginResponse = await login(address, signature);
      const { user, tokens } = loginResponse;
      TokenService.setLocalAccessToken(tokens.accessToken);
      TokenService.setLocalRefreshToken(tokens.refreshToken);
      setPublicProfile(user.publicProfile);
      const data = await getOrbisData(address);
      if (data) {
        const { profile: _profile, followings: _followings, followers: _followers } = data;
        setOrbisProfile(_profile);
        setFollowers(_followers);
        setFollowings(_followings);
      }
    } catch (error) {
      disconnectWallet();
    }
  };

  const disconnectWallet = async () => {
    clearLocalStorage();
    await disconnectAsync();
    await disconnectOrbis();
  };

  const updateProfile = async (newProfile: Partial<IOrbisProfile>) => {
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

  return (
    <AuthContext.Provider
      value={{
        connectWallet,
        disconnectWallet,
        updateProfile,
        orbisProfile,
        publicProfile,
        followers,
        followings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
