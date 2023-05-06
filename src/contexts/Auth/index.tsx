import { getOneTimeKey, login } from "api/auth";
import { useWallet } from "hooks/useWallet";
import { FC, ReactNode, createContext } from "react";
import { constructRawMessage } from "utilities/helpers/auth";
import { Connector } from "wagmi";

interface IAuthContext {
  connectWallet: (connector: Connector) => Promise<void>;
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
  const { connectAsync, signMessageAsync } = useWallet();

  const connectWallet = async (connector: Connector) => {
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
    const oneTimeKey = await getOneTimeKey(address);
    const rawMessage = constructRawMessage(oneTimeKey);
    const signature = await signMessageAsync({
      message: rawMessage,
    });
    // sign message
    const loginResponse = await login(address, signature);
    const { user, tokens } = loginResponse;
  };

  const disconnectWallet = async () => {};

  return (
    <AuthContext.Provider value={{ connectWallet, disconnectWallet }}>
      {children}
    </AuthContext.Provider>
  );
};
