import { Client, Conversation, Message } from "@xmtp/xmtp-js";
import { Signer } from "ethers";
import { useMessageStore } from "hooks/useMessageStore";
import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

export type MessageStoreEvent = {
  peerAddress: string;
  messages: Message[];
};

export type XmtpContextType = {
  wallet: Signer | undefined;
  walletAddr: string | undefined;
  connected: boolean | undefined;
  client: Client | undefined;
  conversations: Conversation[];
  loadingConversations: boolean;
  // FIXME: Fix Types
  initXmtp: (passedWallet: any) => Promise<void>;
  getMessages: (peerAddress: string) => Message[];
  dispatchMessages?: Dispatch<MessageStoreEvent>;
  // FIXME: Fix Types
  connectXmtp: (wallet: any) => void;
  disconnectXmtp: () => void;
};

export const XmtpContext = createContext<XmtpContextType>({
  wallet: undefined,
  walletAddr: undefined,
  connected: undefined,
  client: undefined,
  conversations: [],
  loadingConversations: false,
  getMessages: () => [],
  initXmtp: async () => undefined,
  connectXmtp: () => undefined,
  disconnectXmtp: () => undefined,
});

interface XmtpProviderProps {
  children: ReactNode;
}

export const XmtpProvider: FC<XmtpProviderProps> = ({ children }) => {
  const [client, setClient] = useState<Client>();
  const [connected, setConnected] = useState<boolean>(false);
  const { getMessages, dispatchMessages } = useMessageStore();
  const [loadingConversations, setLoadingConversations] = useState<boolean>(false);

  const [wallet, setWallet] = useState<Signer>();
  const [walletAddr, setWalletAddr] = useState<string>();

  const [conversations, dispatchConversations] = useReducer(
    (state: Conversation[], newConvos: Conversation[] | undefined) => {
      if (newConvos === undefined) return [];
      const convs = newConvos.filter(
        convo =>
          state.findIndex(otherConvo => {
            return convo.peerAddress === otherConvo.peerAddress;
          }) < 0 && convo.peerAddress !== client?.address,
      );
      return convs === undefined ? [] : state.concat(convs);
    },
    [],
  );

  const connectXmtp = useCallback(
    async (wallet: Signer) => {
      if (!client) return;
      setWallet(wallet);
      const address = await wallet.getAddress();
      setWalletAddr(address);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [setWallet, setWalletAddr],
  );

  const disconnectXmtp = useCallback(() => {
    setWallet(undefined);
    setWalletAddr(undefined);
    setClient(undefined);
    dispatchConversations(undefined);
    setConnected(false);
  }, [setWallet, setWalletAddr, setClient, dispatchConversations]);

  const initXmtp = useCallback(async (passedWallet: Signer) => {
    type XMTPEnvironments = "dev" | "production";
    const environment = process.env.NEXT_PUBLIC_XMTP_ENV as XMTPEnvironments;
    try {
      // eslint-disable-next-line
      console.log("initializing XMTP");
      const clnt = await Client.create(passedWallet as any, {
        env: environment,
      });
      setClient(clnt);
      setConnected(true);
    } catch (error) {
      setConnected(false);
    }
  }, []);

  useEffect(() => {
    console.log("Inside First useEffect <<<>>>", wallet);
    if (!wallet) return;
    initXmtp(wallet);
  }, [wallet, initXmtp]);

  useEffect(() => {
    const listConversation = async () => {
      if (!client) return;
      setLoadingConversations(true);
      const convos = await client.conversations.list();
      convos.forEach((convo: Conversation) => {
        dispatchConversations([convo]);
      });
      setLoadingConversations(false);
    };
    listConversation();
  }, [client, walletAddr]);

  useEffect(() => {
    const streamConversations = async () => {
      if (!client) return;
      const stream = await client.conversations.stream();
      for await (const convo of stream) {
        dispatchConversations([convo]);
      }
    };
    streamConversations();
  }, [client, walletAddr]);

  const [providerState, setProviderState] = useState<XmtpContextType>({
    wallet,
    walletAddr,
    client,
    conversations,
    connected,
    loadingConversations,
    initXmtp,
    getMessages,
    dispatchMessages,
    connectXmtp,
    disconnectXmtp,
  });

  useEffect(() => {
    setProviderState({
      wallet,
      walletAddr,
      client,
      conversations,
      loadingConversations,
      connected,
      initXmtp,
      getMessages,
      dispatchMessages,
      connectXmtp,
      disconnectXmtp,
    });
  }, [
    wallet,
    walletAddr,
    client,
    conversations,
    connected,
    loadingConversations,
    getMessages,
    dispatchMessages,
    connectXmtp,
    disconnectXmtp,
    initXmtp,
  ]);

  return <XmtpContext.Provider value={{ ...providerState }}>{children}</XmtpContext.Provider>;
};

export const useXmtp = (): XmtpContextType => useContext(XmtpContext);
