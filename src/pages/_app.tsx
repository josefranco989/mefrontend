import * as React from "react";
import Head from "next/head";
import { AppProps } from "next/app";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider, EmotionCache } from "@emotion/react";
import theme from "../styles/theme/theme";
import createEmotionCache from "../utils/createEmotionCache";
import Sidebar from "components/Sidebar";
import { WagmiConfig, configureChains, createClient, goerli } from "wagmi";
import { MetaMaskConnector } from "wagmi/connectors/metaMask";
import { WalletConnectConnector } from "wagmi/connectors/walletConnect";
import { infuraProvider } from "wagmi/providers/infura";
import { OrbisProfileProvider } from "contexts/Orbis";

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache();

export interface MyAppProps extends AppProps {
  emotionCache?: EmotionCache;
}

const { provider, webSocketProvider } = configureChains(
  [goerli],
  [infuraProvider({ apiKey: process.env.NEXT_PUBLIC_INFURA_PROJECT_SECRET || "" })],
);

const client = createClient({
  autoConnect: true,
  connectors: [
    new WalletConnectConnector({
      chains: [goerli],
      options: {
        projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_ID || "",
        showQrModal: true,
      },
    }),
    new MetaMaskConnector({
      chains: [goerli],
      options: {
        UNSTABLE_shimOnConnectSelectAccount: true,
      },
    }),
  ],
  provider,
  webSocketProvider,
});

export default function MyApp(props: MyAppProps) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <WagmiConfig client={client}>
      <OrbisProfileProvider>
        <CacheProvider value={emotionCache}>
          <Head>
            <meta name="viewport" content="initial-scale=1, width=device-width" />
          </Head>
          <ThemeProvider theme={theme}>
            {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
            <CssBaseline />
            <Sidebar />
            <Component {...pageProps} />
          </ThemeProvider>
        </CacheProvider>
      </OrbisProfileProvider>
    </WagmiConfig>
  );
}
