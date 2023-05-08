import { getTypedData, login } from "api/auth";
import { TokenService } from "api/token";
import { useOrbisContext } from "contexts/Orbis";
import { IOrbisFollowers, IOrbisFollowing } from "contexts/Orbis/types";
import { ethers } from "ethers";
import { useWallet } from "hooks/useWallet";
import { FC, ReactNode, createContext, useContext, useEffect, useState } from "react";
import { clearLocalStorage, getOrbisData, getOrbisProfileByAddress } from "utilities/helpers";
import { IOrbisProfile, IPublicProfile } from "utilities/types";
import { Connector } from "wagmi";

interface IAuthContext {
  connectWallet: (connector: Connector, chainId: number) => Promise<void>;
  disconnectWallet: () => Promise<void>;
  publicProfile: IPublicProfile | undefined;
  orbisProfile: IOrbisProfile | undefined;
  followers: IOrbisFollowers[] | undefined;
  followings: IOrbisFollowing[] | undefined;
}

export const AuthContext = createContext<IAuthContext>({
  connectWallet: async (connector: Connector) => {},
  disconnectWallet: async () => {},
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
  const { connect: connectOrbis, disconnect: disconnectOrbis } = useOrbisContext();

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

  return (
    <AuthContext.Provider
      value={{
        orbisProfile,
        publicProfile,
        connectWallet,
        disconnectWallet,
        followers,
        followings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
