import type {
  DailyCurrencyPriceCandlesDetailsFragment,
  DailyMeTokenDetailsFragment,
  DailyTokenHistoryDetailsFragment,
  HoldingStateDetailsFragment,
  HourlyCurrencyPriceCandlesDetailsFragment,
  HourlyMeTokenDetailsFragment,
  HourlyTokenHistoryDetailsFragment,
  LatestMeTokenStateDetailsFragment,
  MeTokenDetailsFragment,
  MeTokenHoldingDetailsFragment,
  PortfolioHistoryDetailsFragment,
  TopHolderDetailsFragment,
  TransactionDetailsFragment,
  UserHoldingStateHistoryDetailsFragment,
} from "graphql/autogen/types";
import type {
  CurrencyPriceCandle,
  Holding,
  MeToken2,
  MeTokenState,
  TokenTransaction,
  User,
} from "web3/types";

// TODO: Improve parsing functions later

export const parseMeToken = (
  meTokenDetails:
    | MeTokenState
    | HourlyMeTokenDetailsFragment
    | DailyMeTokenDetailsFragment
    | MeTokenDetailsFragment
    | LatestMeTokenStateDetailsFragment
    | MeTokenHoldingDetailsFragment
    | DailyTokenHistoryDetailsFragment
    | HourlyTokenHistoryDetailsFragment,
): MeToken2 => ({
  ...meTokenDetails,
});

export const parseCurrencyPriceCandles = (
  dailyCurrencyPriceCandlesDetails:
    | HourlyCurrencyPriceCandlesDetailsFragment
    | DailyCurrencyPriceCandlesDetailsFragment,
): CurrencyPriceCandle => ({
  ...dailyCurrencyPriceCandlesDetails,
});

export const parseMeTokenState = (
  meTokenStateDetails: MeTokenState | DailyTokenHistoryDetailsFragment,
): MeToken2 => ({
  ...meTokenStateDetails,
});

export const parseHolding = (
  holdingDetails: HoldingStateDetailsFragment | TopHolderDetailsFragment,
): Holding => ({
  ...holdingDetails,
});

export const parseUser = (
  userDetails: UserHoldingStateHistoryDetailsFragment | PortfolioHistoryDetailsFragment,
): User => ({
  ...userDetails,
});

export const parseTransaction = (
  transactionDetails: TransactionDetailsFragment,
): TokenTransaction => ({
  ...transactionDetails,
});
