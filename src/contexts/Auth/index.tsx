import { getTypedData, login } from "api/auth";
import { useOrbisContext } from "contexts/Orbis";
import { useWallet } from "hooks/useWallet";
import { FC, ReactNode, createContext, useContext } from "react";
import { clearLocalStorage } from "utilities/helpers";
import { Connector } from "wagmi";

interface IAuthContext {
  connectWallet: (connector: Connector, chainId: string) => Promise<void>;
  disconnectWallet: () => Promise<void>;
}

export const AuthContext = createContext<IAuthContext>({
  connectWallet: async (connector: Connector) => {},
  disconnectWallet: async () => {},
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const { connectAsync, signTypedDataAsync, disconnectAsync } = useWallet();
  const { connect: connectOrbis, disconnect: disconnectOrbis } = useOrbisContext();

  const connectWallet = async (connector: Connector, chainId: string) => {
    try {
      const {
        account: address,
        chain: { unsupported },
      } = await connectAsync({ connector });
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
      await connectOrbis(connector);
      const { user, tokens } = loginResponse;
      console.log({ user, tokens });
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
    <AuthContext.Provider value={{ connectWallet, disconnectWallet }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
