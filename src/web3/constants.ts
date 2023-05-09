import { BigNumber } from "ethers";

const {
  REACT_APP_DAI_CONTRACT,
  REACT_APP_MAINNET_RPC: MAINNET_RPC,
  REACT_APP_PINATA_GATEWAY,
  REACT_APP_GOERLI_RPC: GOERLI_RPC,
  REACT_APP_SUBGRAPH_URL,
  REACT_APP_CHAIN_ID,
} = process.env;

type CurrencyInfo = {
  [chainId: number]: {
    name: string;
    symbol: string;
  };
};

export const NETWORK_CURRENCIES: CurrencyInfo = {
  1: {
    name: "Ethereum",
    symbol: "ETH",
  },
  5: {
    name: "Ethereum",
    symbol: "ETH",
  },
};

type StringInfo = {
  [chainId: number]: string;
};

export const RPC_URLS: StringInfo = {
  1: process.env.NEXT_PUBLIC_MAINNET_RPC || "",
  5: process.env.NEXT_PUBLIC_GOERLI_RPC || "",
};

export const NETWORK_NAMES: StringInfo = {
  1: "ETH Mainnet",
  5: "Goerli Testnet",
};

export const NETWORK_LABELS: StringInfo = {
  1: "Mainnet",
  5: "Goerli",
};

export const EXPLORER_URLS: StringInfo = {
  1: "https://etherscan.io",
  5: "https://goerli.etherscan.io",
};

export const SUBGRAPH_URLS: StringInfo = {
  1: process.env.NEXT_PUBLIC_SUBGRAPH_URL || "",
  5: process.env.NEXT_PUBLIC_SUBGRAPH_URL || "",
};

export const COINGECKO_PRICE_API =
  "https://api.coingecko.com/api/v3/simple/price?ids={tokenId}&vs_currencies=USD";

type CoingeckoTokenIdInfo = {
  [symbol: string]: string;
};

export const COINGECKO_TOKEN_ID: CoingeckoTokenIdInfo = {
  DAI: "dai",
  ETH: "ethereum",
  USDC: "usd-coin",
};

export const ENS_CHAINS = [1, 5];

export const SUPPORTED_NETWORKS: Array<number> = [Number(process.env.NEXT_PUBLIC_CHAIN_ID)];

export const DEFAULT_NETWORK = SUPPORTED_NETWORKS[0];

export const SUBGRAPH_POLL_INTERVAL = 5000;

export const ADDRESS_ZERO = "0x0000000000000000000000000000000000000000";

export const RESERVE_WEIGHT_PRECISION = BigNumber.from("1000000");

export const REFUND_RATIO_PRECISION = BigNumber.from("10").pow("6");

export const VAULT_COLLATERAL_TOKENS = [
  { address: process.env.NEXT_PUBLIC_DAI_CONTRACT || ADDRESS_ZERO, symbol: "DAI" },
];

export const IPFS_GATEWAY = REACT_APP_PINATA_GATEWAY || "https://ipfs.io";
