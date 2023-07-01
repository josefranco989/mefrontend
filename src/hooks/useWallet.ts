import {
  useAccount,
  useConnect,
  useDisconnect,
  useEnsAvatar,
  useEnsName,
  useProvider,
  useSigner,
  useSignMessage,
  useSignTypedData,
} from "wagmi";

const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 5;

export const useWallet = () => {
  const { connect, connectors, error, isLoading: connecting, connectAsync } = useConnect();
  const { disconnect, disconnectAsync } = useDisconnect();
  const {
    address,
    isConnected,
    isConnecting: loadingAccount,
    connector: connectedConnector,
  } = useAccount();
  const { data: ensAvatar } = useEnsAvatar({ address });
  const { data: ensName } = useEnsName({
    address,
    chainId: chainId,
  });
  const { data: signer } = useSigner({ chainId: chainId });
  const {
    signMessage,
    data: signature,
    isLoading: signingMessage,
    signMessageAsync,
  } = useSignMessage();

  const { signTypedDataAsync } = useSignTypedData();

  const provider = useProvider({
    chainId: chainId,
  });

  return {
    // connection
    connect,
    connectors,
    error,
    connecting,
    connectAsync,

    // disconnect
    disconnect,
    disconnectAsync,

    // account resource
    address,
    isConnected,
    loadingAccount,
    ensAvatar,
    ensName,
    connectedConnector,

    // signing process
    signMessage,
    signature,
    signingMessage,
    signMessageAsync,

    // signer
    signer,

    // provider
    provider,

    signTypedDataAsync,
  };
};
