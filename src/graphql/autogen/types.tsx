/* eslint-disable */
import gql from "graphql-tag";
import * as Urql from "urql";
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  BigDecimal: any;
  BigInt: any;
  Bytes: any;
};

export type BlockChangedFilter = {
  number_gte: Scalars["Int"];
};

export type Block_Height = {
  hash?: Maybe<Scalars["Bytes"]>;
  number?: Maybe<Scalars["Int"]>;
  number_gte?: Maybe<Scalars["Int"]>;
};

export type CollateralToken = {
  __typename?: "CollateralToken";
  id: Scalars["ID"];
};

export type CollateralToken_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<CollateralToken_Filter>>>;
  or?: Maybe<Array<Maybe<CollateralToken_Filter>>>;
};

export enum CollateralToken_OrderBy {
  Id = "id",
}

export type Cron = {
  __typename?: "Cron";
  id: Scalars["ID"];
  cron: Scalars["BigInt"];
  currencies: Array<Currency>;
};

export type CronCurrenciesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Currency_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Currency_Filter>;
};

export type Cron_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  cron?: Maybe<Scalars["BigInt"]>;
  cron_not?: Maybe<Scalars["BigInt"]>;
  cron_gt?: Maybe<Scalars["BigInt"]>;
  cron_lt?: Maybe<Scalars["BigInt"]>;
  cron_gte?: Maybe<Scalars["BigInt"]>;
  cron_lte?: Maybe<Scalars["BigInt"]>;
  cron_in?: Maybe<Array<Scalars["BigInt"]>>;
  cron_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  currencies?: Maybe<Array<Scalars["String"]>>;
  currencies_not?: Maybe<Array<Scalars["String"]>>;
  currencies_contains?: Maybe<Array<Scalars["String"]>>;
  currencies_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  currencies_not_contains?: Maybe<Array<Scalars["String"]>>;
  currencies_not_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  currencies_?: Maybe<Currency_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<Cron_Filter>>>;
  or?: Maybe<Array<Maybe<Cron_Filter>>>;
};

export enum Cron_OrderBy {
  Id = "id",
  Cron = "cron",
  Currencies = "currencies",
}

export type Currency = {
  __typename?: "Currency";
  id: Scalars["ID"];
  price?: Maybe<CurrencyPrice>;
  hourly?: Maybe<HourlyCurrencyPriceCandle>;
  daily?: Maybe<DailyCurrencyPriceCandle>;
  monthly?: Maybe<MonthlyCurrencyPriceCandle>;
  hourlyHistory: Array<HourlyCurrencyPriceCandle>;
  dailyHistory: Array<DailyCurrencyPriceCandle>;
  monthlyHistory: Array<MonthlyCurrencyPriceCandle>;
};

export type CurrencyHourlyHistoryArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyCurrencyPriceCandle_Filter>;
};

export type CurrencyDailyHistoryArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyCurrencyPriceCandle_Filter>;
};

export type CurrencyMonthlyHistoryArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
};

export type CurrencyPrice = {
  __typename?: "CurrencyPrice";
  id: Scalars["ID"];
  currency: Currency;
  price: Scalars["BigDecimal"];
  timestamp: Scalars["BigInt"];
};

export type CurrencyPrice_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  currency?: Maybe<Scalars["String"]>;
  currency_not?: Maybe<Scalars["String"]>;
  currency_gt?: Maybe<Scalars["String"]>;
  currency_lt?: Maybe<Scalars["String"]>;
  currency_gte?: Maybe<Scalars["String"]>;
  currency_lte?: Maybe<Scalars["String"]>;
  currency_in?: Maybe<Array<Scalars["String"]>>;
  currency_not_in?: Maybe<Array<Scalars["String"]>>;
  currency_contains?: Maybe<Scalars["String"]>;
  currency_contains_nocase?: Maybe<Scalars["String"]>;
  currency_not_contains?: Maybe<Scalars["String"]>;
  currency_not_contains_nocase?: Maybe<Scalars["String"]>;
  currency_starts_with?: Maybe<Scalars["String"]>;
  currency_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_starts_with?: Maybe<Scalars["String"]>;
  currency_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_ends_with?: Maybe<Scalars["String"]>;
  currency_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_ends_with?: Maybe<Scalars["String"]>;
  currency_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_?: Maybe<Currency_Filter>;
  price?: Maybe<Scalars["BigDecimal"]>;
  price_not?: Maybe<Scalars["BigDecimal"]>;
  price_gt?: Maybe<Scalars["BigDecimal"]>;
  price_lt?: Maybe<Scalars["BigDecimal"]>;
  price_gte?: Maybe<Scalars["BigDecimal"]>;
  price_lte?: Maybe<Scalars["BigDecimal"]>;
  price_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  price_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  timestamp?: Maybe<Scalars["BigInt"]>;
  timestamp_not?: Maybe<Scalars["BigInt"]>;
  timestamp_gt?: Maybe<Scalars["BigInt"]>;
  timestamp_lt?: Maybe<Scalars["BigInt"]>;
  timestamp_gte?: Maybe<Scalars["BigInt"]>;
  timestamp_lte?: Maybe<Scalars["BigInt"]>;
  timestamp_in?: Maybe<Array<Scalars["BigInt"]>>;
  timestamp_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<CurrencyPrice_Filter>>>;
  or?: Maybe<Array<Maybe<CurrencyPrice_Filter>>>;
};

export enum CurrencyPrice_OrderBy {
  Id = "id",
  Currency = "currency",
  CurrencyId = "currency__id",
  Price = "price",
  Timestamp = "timestamp",
}

export type Currency_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  price?: Maybe<Scalars["String"]>;
  price_not?: Maybe<Scalars["String"]>;
  price_gt?: Maybe<Scalars["String"]>;
  price_lt?: Maybe<Scalars["String"]>;
  price_gte?: Maybe<Scalars["String"]>;
  price_lte?: Maybe<Scalars["String"]>;
  price_in?: Maybe<Array<Scalars["String"]>>;
  price_not_in?: Maybe<Array<Scalars["String"]>>;
  price_contains?: Maybe<Scalars["String"]>;
  price_contains_nocase?: Maybe<Scalars["String"]>;
  price_not_contains?: Maybe<Scalars["String"]>;
  price_not_contains_nocase?: Maybe<Scalars["String"]>;
  price_starts_with?: Maybe<Scalars["String"]>;
  price_starts_with_nocase?: Maybe<Scalars["String"]>;
  price_not_starts_with?: Maybe<Scalars["String"]>;
  price_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  price_ends_with?: Maybe<Scalars["String"]>;
  price_ends_with_nocase?: Maybe<Scalars["String"]>;
  price_not_ends_with?: Maybe<Scalars["String"]>;
  price_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  price_?: Maybe<CurrencyPrice_Filter>;
  hourly?: Maybe<Scalars["String"]>;
  hourly_not?: Maybe<Scalars["String"]>;
  hourly_gt?: Maybe<Scalars["String"]>;
  hourly_lt?: Maybe<Scalars["String"]>;
  hourly_gte?: Maybe<Scalars["String"]>;
  hourly_lte?: Maybe<Scalars["String"]>;
  hourly_in?: Maybe<Array<Scalars["String"]>>;
  hourly_not_in?: Maybe<Array<Scalars["String"]>>;
  hourly_contains?: Maybe<Scalars["String"]>;
  hourly_contains_nocase?: Maybe<Scalars["String"]>;
  hourly_not_contains?: Maybe<Scalars["String"]>;
  hourly_not_contains_nocase?: Maybe<Scalars["String"]>;
  hourly_starts_with?: Maybe<Scalars["String"]>;
  hourly_starts_with_nocase?: Maybe<Scalars["String"]>;
  hourly_not_starts_with?: Maybe<Scalars["String"]>;
  hourly_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  hourly_ends_with?: Maybe<Scalars["String"]>;
  hourly_ends_with_nocase?: Maybe<Scalars["String"]>;
  hourly_not_ends_with?: Maybe<Scalars["String"]>;
  hourly_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  hourly_?: Maybe<HourlyCurrencyPriceCandle_Filter>;
  daily?: Maybe<Scalars["String"]>;
  daily_not?: Maybe<Scalars["String"]>;
  daily_gt?: Maybe<Scalars["String"]>;
  daily_lt?: Maybe<Scalars["String"]>;
  daily_gte?: Maybe<Scalars["String"]>;
  daily_lte?: Maybe<Scalars["String"]>;
  daily_in?: Maybe<Array<Scalars["String"]>>;
  daily_not_in?: Maybe<Array<Scalars["String"]>>;
  daily_contains?: Maybe<Scalars["String"]>;
  daily_contains_nocase?: Maybe<Scalars["String"]>;
  daily_not_contains?: Maybe<Scalars["String"]>;
  daily_not_contains_nocase?: Maybe<Scalars["String"]>;
  daily_starts_with?: Maybe<Scalars["String"]>;
  daily_starts_with_nocase?: Maybe<Scalars["String"]>;
  daily_not_starts_with?: Maybe<Scalars["String"]>;
  daily_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  daily_ends_with?: Maybe<Scalars["String"]>;
  daily_ends_with_nocase?: Maybe<Scalars["String"]>;
  daily_not_ends_with?: Maybe<Scalars["String"]>;
  daily_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  daily_?: Maybe<DailyCurrencyPriceCandle_Filter>;
  monthly?: Maybe<Scalars["String"]>;
  monthly_not?: Maybe<Scalars["String"]>;
  monthly_gt?: Maybe<Scalars["String"]>;
  monthly_lt?: Maybe<Scalars["String"]>;
  monthly_gte?: Maybe<Scalars["String"]>;
  monthly_lte?: Maybe<Scalars["String"]>;
  monthly_in?: Maybe<Array<Scalars["String"]>>;
  monthly_not_in?: Maybe<Array<Scalars["String"]>>;
  monthly_contains?: Maybe<Scalars["String"]>;
  monthly_contains_nocase?: Maybe<Scalars["String"]>;
  monthly_not_contains?: Maybe<Scalars["String"]>;
  monthly_not_contains_nocase?: Maybe<Scalars["String"]>;
  monthly_starts_with?: Maybe<Scalars["String"]>;
  monthly_starts_with_nocase?: Maybe<Scalars["String"]>;
  monthly_not_starts_with?: Maybe<Scalars["String"]>;
  monthly_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  monthly_ends_with?: Maybe<Scalars["String"]>;
  monthly_ends_with_nocase?: Maybe<Scalars["String"]>;
  monthly_not_ends_with?: Maybe<Scalars["String"]>;
  monthly_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  monthly_?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
  hourlyHistory_?: Maybe<HourlyCurrencyPriceCandle_Filter>;
  dailyHistory_?: Maybe<DailyCurrencyPriceCandle_Filter>;
  monthlyHistory_?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<Currency_Filter>>>;
  or?: Maybe<Array<Maybe<Currency_Filter>>>;
};

export enum Currency_OrderBy {
  Id = "id",
  Price = "price",
  PriceId = "price__id",
  PricePrice = "price__price",
  PriceTimestamp = "price__timestamp",
  Hourly = "hourly",
  HourlyId = "hourly__id",
  HourlyFrom = "hourly__from",
  HourlyTo = "hourly__to",
  HourlyOpen = "hourly__open",
  HourlyClose = "hourly__close",
  HourlyLow = "hourly__low",
  HourlyHigh = "hourly__high",
  Daily = "daily",
  DailyId = "daily__id",
  DailyFrom = "daily__from",
  DailyTo = "daily__to",
  DailyOpen = "daily__open",
  DailyClose = "daily__close",
  DailyLow = "daily__low",
  DailyHigh = "daily__high",
  Monthly = "monthly",
  MonthlyId = "monthly__id",
  MonthlyFrom = "monthly__from",
  MonthlyTo = "monthly__to",
  MonthlyOpen = "monthly__open",
  MonthlyClose = "monthly__close",
  MonthlyLow = "monthly__low",
  MonthlyHigh = "monthly__high",
  HourlyHistory = "hourlyHistory",
  DailyHistory = "dailyHistory",
  MonthlyHistory = "monthlyHistory",
}

export type DailyCurrencyPriceCandle = {
  __typename?: "DailyCurrencyPriceCandle";
  id: Scalars["ID"];
  currency: Currency;
  group: DailyPriceCandleGroup;
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  open: Scalars["BigDecimal"];
  openRef: CurrencyPrice;
  close: Scalars["BigDecimal"];
  closeRef: CurrencyPrice;
  low: Scalars["BigDecimal"];
  lowRef: CurrencyPrice;
  high: Scalars["BigDecimal"];
  highRef: CurrencyPrice;
};

export type DailyCurrencyPriceCandle_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  currency?: Maybe<Scalars["String"]>;
  currency_not?: Maybe<Scalars["String"]>;
  currency_gt?: Maybe<Scalars["String"]>;
  currency_lt?: Maybe<Scalars["String"]>;
  currency_gte?: Maybe<Scalars["String"]>;
  currency_lte?: Maybe<Scalars["String"]>;
  currency_in?: Maybe<Array<Scalars["String"]>>;
  currency_not_in?: Maybe<Array<Scalars["String"]>>;
  currency_contains?: Maybe<Scalars["String"]>;
  currency_contains_nocase?: Maybe<Scalars["String"]>;
  currency_not_contains?: Maybe<Scalars["String"]>;
  currency_not_contains_nocase?: Maybe<Scalars["String"]>;
  currency_starts_with?: Maybe<Scalars["String"]>;
  currency_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_starts_with?: Maybe<Scalars["String"]>;
  currency_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_ends_with?: Maybe<Scalars["String"]>;
  currency_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_ends_with?: Maybe<Scalars["String"]>;
  currency_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_?: Maybe<Currency_Filter>;
  group?: Maybe<Scalars["String"]>;
  group_not?: Maybe<Scalars["String"]>;
  group_gt?: Maybe<Scalars["String"]>;
  group_lt?: Maybe<Scalars["String"]>;
  group_gte?: Maybe<Scalars["String"]>;
  group_lte?: Maybe<Scalars["String"]>;
  group_in?: Maybe<Array<Scalars["String"]>>;
  group_not_in?: Maybe<Array<Scalars["String"]>>;
  group_contains?: Maybe<Scalars["String"]>;
  group_contains_nocase?: Maybe<Scalars["String"]>;
  group_not_contains?: Maybe<Scalars["String"]>;
  group_not_contains_nocase?: Maybe<Scalars["String"]>;
  group_starts_with?: Maybe<Scalars["String"]>;
  group_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_not_starts_with?: Maybe<Scalars["String"]>;
  group_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_ends_with?: Maybe<Scalars["String"]>;
  group_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_not_ends_with?: Maybe<Scalars["String"]>;
  group_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_?: Maybe<DailyPriceCandleGroup_Filter>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  open?: Maybe<Scalars["BigDecimal"]>;
  open_not?: Maybe<Scalars["BigDecimal"]>;
  open_gt?: Maybe<Scalars["BigDecimal"]>;
  open_lt?: Maybe<Scalars["BigDecimal"]>;
  open_gte?: Maybe<Scalars["BigDecimal"]>;
  open_lte?: Maybe<Scalars["BigDecimal"]>;
  open_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  open_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  openRef?: Maybe<Scalars["String"]>;
  openRef_not?: Maybe<Scalars["String"]>;
  openRef_gt?: Maybe<Scalars["String"]>;
  openRef_lt?: Maybe<Scalars["String"]>;
  openRef_gte?: Maybe<Scalars["String"]>;
  openRef_lte?: Maybe<Scalars["String"]>;
  openRef_in?: Maybe<Array<Scalars["String"]>>;
  openRef_not_in?: Maybe<Array<Scalars["String"]>>;
  openRef_contains?: Maybe<Scalars["String"]>;
  openRef_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_not_contains?: Maybe<Scalars["String"]>;
  openRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_starts_with?: Maybe<Scalars["String"]>;
  openRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_starts_with?: Maybe<Scalars["String"]>;
  openRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_ends_with?: Maybe<Scalars["String"]>;
  openRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_ends_with?: Maybe<Scalars["String"]>;
  openRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_?: Maybe<CurrencyPrice_Filter>;
  close?: Maybe<Scalars["BigDecimal"]>;
  close_not?: Maybe<Scalars["BigDecimal"]>;
  close_gt?: Maybe<Scalars["BigDecimal"]>;
  close_lt?: Maybe<Scalars["BigDecimal"]>;
  close_gte?: Maybe<Scalars["BigDecimal"]>;
  close_lte?: Maybe<Scalars["BigDecimal"]>;
  close_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  close_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  closeRef?: Maybe<Scalars["String"]>;
  closeRef_not?: Maybe<Scalars["String"]>;
  closeRef_gt?: Maybe<Scalars["String"]>;
  closeRef_lt?: Maybe<Scalars["String"]>;
  closeRef_gte?: Maybe<Scalars["String"]>;
  closeRef_lte?: Maybe<Scalars["String"]>;
  closeRef_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_not_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_contains?: Maybe<Scalars["String"]>;
  closeRef_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_contains?: Maybe<Scalars["String"]>;
  closeRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_starts_with?: Maybe<Scalars["String"]>;
  closeRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_ends_with?: Maybe<Scalars["String"]>;
  closeRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_?: Maybe<CurrencyPrice_Filter>;
  low?: Maybe<Scalars["BigDecimal"]>;
  low_not?: Maybe<Scalars["BigDecimal"]>;
  low_gt?: Maybe<Scalars["BigDecimal"]>;
  low_lt?: Maybe<Scalars["BigDecimal"]>;
  low_gte?: Maybe<Scalars["BigDecimal"]>;
  low_lte?: Maybe<Scalars["BigDecimal"]>;
  low_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  low_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  lowRef?: Maybe<Scalars["String"]>;
  lowRef_not?: Maybe<Scalars["String"]>;
  lowRef_gt?: Maybe<Scalars["String"]>;
  lowRef_lt?: Maybe<Scalars["String"]>;
  lowRef_gte?: Maybe<Scalars["String"]>;
  lowRef_lte?: Maybe<Scalars["String"]>;
  lowRef_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_not_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_contains?: Maybe<Scalars["String"]>;
  lowRef_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_contains?: Maybe<Scalars["String"]>;
  lowRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_starts_with?: Maybe<Scalars["String"]>;
  lowRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_ends_with?: Maybe<Scalars["String"]>;
  lowRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_?: Maybe<CurrencyPrice_Filter>;
  high?: Maybe<Scalars["BigDecimal"]>;
  high_not?: Maybe<Scalars["BigDecimal"]>;
  high_gt?: Maybe<Scalars["BigDecimal"]>;
  high_lt?: Maybe<Scalars["BigDecimal"]>;
  high_gte?: Maybe<Scalars["BigDecimal"]>;
  high_lte?: Maybe<Scalars["BigDecimal"]>;
  high_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  high_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  highRef?: Maybe<Scalars["String"]>;
  highRef_not?: Maybe<Scalars["String"]>;
  highRef_gt?: Maybe<Scalars["String"]>;
  highRef_lt?: Maybe<Scalars["String"]>;
  highRef_gte?: Maybe<Scalars["String"]>;
  highRef_lte?: Maybe<Scalars["String"]>;
  highRef_in?: Maybe<Array<Scalars["String"]>>;
  highRef_not_in?: Maybe<Array<Scalars["String"]>>;
  highRef_contains?: Maybe<Scalars["String"]>;
  highRef_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_not_contains?: Maybe<Scalars["String"]>;
  highRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_starts_with?: Maybe<Scalars["String"]>;
  highRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_starts_with?: Maybe<Scalars["String"]>;
  highRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_ends_with?: Maybe<Scalars["String"]>;
  highRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_ends_with?: Maybe<Scalars["String"]>;
  highRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_?: Maybe<CurrencyPrice_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<DailyCurrencyPriceCandle_Filter>>>;
  or?: Maybe<Array<Maybe<DailyCurrencyPriceCandle_Filter>>>;
};

export enum DailyCurrencyPriceCandle_OrderBy {
  Id = "id",
  Currency = "currency",
  CurrencyId = "currency__id",
  Group = "group",
  GroupId = "group__id",
  GroupFrom = "group__from",
  GroupTo = "group__to",
  From = "from",
  To = "to",
  Open = "open",
  OpenRef = "openRef",
  OpenRefId = "openRef__id",
  OpenRefPrice = "openRef__price",
  OpenRefTimestamp = "openRef__timestamp",
  Close = "close",
  CloseRef = "closeRef",
  CloseRefId = "closeRef__id",
  CloseRefPrice = "closeRef__price",
  CloseRefTimestamp = "closeRef__timestamp",
  Low = "low",
  LowRef = "lowRef",
  LowRefId = "lowRef__id",
  LowRefPrice = "lowRef__price",
  LowRefTimestamp = "lowRef__timestamp",
  High = "high",
  HighRef = "highRef",
  HighRefId = "highRef__id",
  HighRefPrice = "highRef__price",
  HighRefTimestamp = "highRef__timestamp",
}

export type DailyMeTokenState = PeriodicMeTokenStateInterface & {
  __typename?: "DailyMeTokenState";
  id: Scalars["ID"];
  metoken: MeToken;
  start: Scalars["BigInt"];
  end: Scalars["BigInt"];
  first: MeTokenState;
  last: MeTokenState;
};

export type DailyMeTokenState_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  start?: Maybe<Scalars["BigInt"]>;
  start_not?: Maybe<Scalars["BigInt"]>;
  start_gt?: Maybe<Scalars["BigInt"]>;
  start_lt?: Maybe<Scalars["BigInt"]>;
  start_gte?: Maybe<Scalars["BigInt"]>;
  start_lte?: Maybe<Scalars["BigInt"]>;
  start_in?: Maybe<Array<Scalars["BigInt"]>>;
  start_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  end?: Maybe<Scalars["BigInt"]>;
  end_not?: Maybe<Scalars["BigInt"]>;
  end_gt?: Maybe<Scalars["BigInt"]>;
  end_lt?: Maybe<Scalars["BigInt"]>;
  end_gte?: Maybe<Scalars["BigInt"]>;
  end_lte?: Maybe<Scalars["BigInt"]>;
  end_in?: Maybe<Array<Scalars["BigInt"]>>;
  end_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  first?: Maybe<Scalars["String"]>;
  first_not?: Maybe<Scalars["String"]>;
  first_gt?: Maybe<Scalars["String"]>;
  first_lt?: Maybe<Scalars["String"]>;
  first_gte?: Maybe<Scalars["String"]>;
  first_lte?: Maybe<Scalars["String"]>;
  first_in?: Maybe<Array<Scalars["String"]>>;
  first_not_in?: Maybe<Array<Scalars["String"]>>;
  first_contains?: Maybe<Scalars["String"]>;
  first_contains_nocase?: Maybe<Scalars["String"]>;
  first_not_contains?: Maybe<Scalars["String"]>;
  first_not_contains_nocase?: Maybe<Scalars["String"]>;
  first_starts_with?: Maybe<Scalars["String"]>;
  first_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_not_starts_with?: Maybe<Scalars["String"]>;
  first_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_ends_with?: Maybe<Scalars["String"]>;
  first_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_not_ends_with?: Maybe<Scalars["String"]>;
  first_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_?: Maybe<MeTokenState_Filter>;
  last?: Maybe<Scalars["String"]>;
  last_not?: Maybe<Scalars["String"]>;
  last_gt?: Maybe<Scalars["String"]>;
  last_lt?: Maybe<Scalars["String"]>;
  last_gte?: Maybe<Scalars["String"]>;
  last_lte?: Maybe<Scalars["String"]>;
  last_in?: Maybe<Array<Scalars["String"]>>;
  last_not_in?: Maybe<Array<Scalars["String"]>>;
  last_contains?: Maybe<Scalars["String"]>;
  last_contains_nocase?: Maybe<Scalars["String"]>;
  last_not_contains?: Maybe<Scalars["String"]>;
  last_not_contains_nocase?: Maybe<Scalars["String"]>;
  last_starts_with?: Maybe<Scalars["String"]>;
  last_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_not_starts_with?: Maybe<Scalars["String"]>;
  last_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_ends_with?: Maybe<Scalars["String"]>;
  last_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_not_ends_with?: Maybe<Scalars["String"]>;
  last_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_?: Maybe<MeTokenState_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<DailyMeTokenState_Filter>>>;
  or?: Maybe<Array<Maybe<DailyMeTokenState_Filter>>>;
};

export enum DailyMeTokenState_OrderBy {
  Id = "id",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  Start = "start",
  End = "end",
  First = "first",
  FirstId = "first__id",
  FirstBalanceLocked = "first__balanceLocked",
  FirstBalancePooled = "first__balancePooled",
  FirstCurrentRate = "first__currentRate",
  FirstBuyRate = "first__buyRate",
  FirstSellRate = "first__sellRate",
  FirstSpendRate = "first__spendRate",
  FirstSupply = "first__supply",
  FirstTimestamp = "first__timestamp",
  FirstTotalHolders = "first__totalHolders",
  FirstTvl = "first__tvl",
  Last = "last",
  LastId = "last__id",
  LastBalanceLocked = "last__balanceLocked",
  LastBalancePooled = "last__balancePooled",
  LastCurrentRate = "last__currentRate",
  LastBuyRate = "last__buyRate",
  LastSellRate = "last__sellRate",
  LastSpendRate = "last__spendRate",
  LastSupply = "last__supply",
  LastTimestamp = "last__timestamp",
  LastTotalHolders = "last__totalHolders",
  LastTvl = "last__tvl",
}

export type DailyPriceCandleGroup = {
  __typename?: "DailyPriceCandleGroup";
  id: Scalars["ID"];
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  currencyCandles: Array<DailyCurrencyPriceCandle>;
};

export type DailyPriceCandleGroupCurrencyCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyCurrencyPriceCandle_Filter>;
};

export type DailyPriceCandleGroup_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  currencyCandles_?: Maybe<DailyCurrencyPriceCandle_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<DailyPriceCandleGroup_Filter>>>;
  or?: Maybe<Array<Maybe<DailyPriceCandleGroup_Filter>>>;
};

export enum DailyPriceCandleGroup_OrderBy {
  Id = "id",
  From = "from",
  To = "to",
  CurrencyCandles = "currencyCandles",
}

export type EacAggregatorProxy = {
  __typename?: "EACAggregatorProxy";
  id: Scalars["ID"];
  aggregator: Scalars["String"];
  currency?: Maybe<Currency>;
};

export type EacAggregatorProxy_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  aggregator?: Maybe<Scalars["String"]>;
  aggregator_not?: Maybe<Scalars["String"]>;
  aggregator_gt?: Maybe<Scalars["String"]>;
  aggregator_lt?: Maybe<Scalars["String"]>;
  aggregator_gte?: Maybe<Scalars["String"]>;
  aggregator_lte?: Maybe<Scalars["String"]>;
  aggregator_in?: Maybe<Array<Scalars["String"]>>;
  aggregator_not_in?: Maybe<Array<Scalars["String"]>>;
  aggregator_contains?: Maybe<Scalars["String"]>;
  aggregator_contains_nocase?: Maybe<Scalars["String"]>;
  aggregator_not_contains?: Maybe<Scalars["String"]>;
  aggregator_not_contains_nocase?: Maybe<Scalars["String"]>;
  aggregator_starts_with?: Maybe<Scalars["String"]>;
  aggregator_starts_with_nocase?: Maybe<Scalars["String"]>;
  aggregator_not_starts_with?: Maybe<Scalars["String"]>;
  aggregator_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  aggregator_ends_with?: Maybe<Scalars["String"]>;
  aggregator_ends_with_nocase?: Maybe<Scalars["String"]>;
  aggregator_not_ends_with?: Maybe<Scalars["String"]>;
  aggregator_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency?: Maybe<Scalars["String"]>;
  currency_not?: Maybe<Scalars["String"]>;
  currency_gt?: Maybe<Scalars["String"]>;
  currency_lt?: Maybe<Scalars["String"]>;
  currency_gte?: Maybe<Scalars["String"]>;
  currency_lte?: Maybe<Scalars["String"]>;
  currency_in?: Maybe<Array<Scalars["String"]>>;
  currency_not_in?: Maybe<Array<Scalars["String"]>>;
  currency_contains?: Maybe<Scalars["String"]>;
  currency_contains_nocase?: Maybe<Scalars["String"]>;
  currency_not_contains?: Maybe<Scalars["String"]>;
  currency_not_contains_nocase?: Maybe<Scalars["String"]>;
  currency_starts_with?: Maybe<Scalars["String"]>;
  currency_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_starts_with?: Maybe<Scalars["String"]>;
  currency_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_ends_with?: Maybe<Scalars["String"]>;
  currency_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_ends_with?: Maybe<Scalars["String"]>;
  currency_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_?: Maybe<Currency_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<EacAggregatorProxy_Filter>>>;
  or?: Maybe<Array<Maybe<EacAggregatorProxy_Filter>>>;
};

export enum EacAggregatorProxy_OrderBy {
  Id = "id",
  Aggregator = "aggregator",
  Currency = "currency",
  CurrencyId = "currency__id",
}

export type Holding = {
  __typename?: "Holding";
  id: Scalars["ID"];
  amount: Scalars["BigDecimal"];
  since: Scalars["BigInt"];
  state: HoldingState;
  stateHistory?: Maybe<Array<HoldingState>>;
  user: User;
  token: MeToken;
};

export type HoldingStateHistoryArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HoldingState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HoldingState_Filter>;
};

export type HoldingState = {
  __typename?: "HoldingState";
  id: Scalars["ID"];
  amount: Scalars["BigDecimal"];
  holding: Holding;
  timestamp: Scalars["BigInt"];
  token: MeToken;
  tokenState?: Maybe<MeTokenState>;
  user: User;
};

export type HoldingState_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  amount?: Maybe<Scalars["BigDecimal"]>;
  amount_not?: Maybe<Scalars["BigDecimal"]>;
  amount_gt?: Maybe<Scalars["BigDecimal"]>;
  amount_lt?: Maybe<Scalars["BigDecimal"]>;
  amount_gte?: Maybe<Scalars["BigDecimal"]>;
  amount_lte?: Maybe<Scalars["BigDecimal"]>;
  amount_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  amount_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  holding?: Maybe<Scalars["String"]>;
  holding_not?: Maybe<Scalars["String"]>;
  holding_gt?: Maybe<Scalars["String"]>;
  holding_lt?: Maybe<Scalars["String"]>;
  holding_gte?: Maybe<Scalars["String"]>;
  holding_lte?: Maybe<Scalars["String"]>;
  holding_in?: Maybe<Array<Scalars["String"]>>;
  holding_not_in?: Maybe<Array<Scalars["String"]>>;
  holding_contains?: Maybe<Scalars["String"]>;
  holding_contains_nocase?: Maybe<Scalars["String"]>;
  holding_not_contains?: Maybe<Scalars["String"]>;
  holding_not_contains_nocase?: Maybe<Scalars["String"]>;
  holding_starts_with?: Maybe<Scalars["String"]>;
  holding_starts_with_nocase?: Maybe<Scalars["String"]>;
  holding_not_starts_with?: Maybe<Scalars["String"]>;
  holding_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  holding_ends_with?: Maybe<Scalars["String"]>;
  holding_ends_with_nocase?: Maybe<Scalars["String"]>;
  holding_not_ends_with?: Maybe<Scalars["String"]>;
  holding_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  holding_?: Maybe<Holding_Filter>;
  timestamp?: Maybe<Scalars["BigInt"]>;
  timestamp_not?: Maybe<Scalars["BigInt"]>;
  timestamp_gt?: Maybe<Scalars["BigInt"]>;
  timestamp_lt?: Maybe<Scalars["BigInt"]>;
  timestamp_gte?: Maybe<Scalars["BigInt"]>;
  timestamp_lte?: Maybe<Scalars["BigInt"]>;
  timestamp_in?: Maybe<Array<Scalars["BigInt"]>>;
  timestamp_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  token?: Maybe<Scalars["String"]>;
  token_not?: Maybe<Scalars["String"]>;
  token_gt?: Maybe<Scalars["String"]>;
  token_lt?: Maybe<Scalars["String"]>;
  token_gte?: Maybe<Scalars["String"]>;
  token_lte?: Maybe<Scalars["String"]>;
  token_in?: Maybe<Array<Scalars["String"]>>;
  token_not_in?: Maybe<Array<Scalars["String"]>>;
  token_contains?: Maybe<Scalars["String"]>;
  token_contains_nocase?: Maybe<Scalars["String"]>;
  token_not_contains?: Maybe<Scalars["String"]>;
  token_not_contains_nocase?: Maybe<Scalars["String"]>;
  token_starts_with?: Maybe<Scalars["String"]>;
  token_starts_with_nocase?: Maybe<Scalars["String"]>;
  token_not_starts_with?: Maybe<Scalars["String"]>;
  token_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  token_ends_with?: Maybe<Scalars["String"]>;
  token_ends_with_nocase?: Maybe<Scalars["String"]>;
  token_not_ends_with?: Maybe<Scalars["String"]>;
  token_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  token_?: Maybe<MeToken_Filter>;
  tokenState?: Maybe<Scalars["String"]>;
  tokenState_not?: Maybe<Scalars["String"]>;
  tokenState_gt?: Maybe<Scalars["String"]>;
  tokenState_lt?: Maybe<Scalars["String"]>;
  tokenState_gte?: Maybe<Scalars["String"]>;
  tokenState_lte?: Maybe<Scalars["String"]>;
  tokenState_in?: Maybe<Array<Scalars["String"]>>;
  tokenState_not_in?: Maybe<Array<Scalars["String"]>>;
  tokenState_contains?: Maybe<Scalars["String"]>;
  tokenState_contains_nocase?: Maybe<Scalars["String"]>;
  tokenState_not_contains?: Maybe<Scalars["String"]>;
  tokenState_not_contains_nocase?: Maybe<Scalars["String"]>;
  tokenState_starts_with?: Maybe<Scalars["String"]>;
  tokenState_starts_with_nocase?: Maybe<Scalars["String"]>;
  tokenState_not_starts_with?: Maybe<Scalars["String"]>;
  tokenState_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  tokenState_ends_with?: Maybe<Scalars["String"]>;
  tokenState_ends_with_nocase?: Maybe<Scalars["String"]>;
  tokenState_not_ends_with?: Maybe<Scalars["String"]>;
  tokenState_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  tokenState_?: Maybe<MeTokenState_Filter>;
  user?: Maybe<Scalars["String"]>;
  user_not?: Maybe<Scalars["String"]>;
  user_gt?: Maybe<Scalars["String"]>;
  user_lt?: Maybe<Scalars["String"]>;
  user_gte?: Maybe<Scalars["String"]>;
  user_lte?: Maybe<Scalars["String"]>;
  user_in?: Maybe<Array<Scalars["String"]>>;
  user_not_in?: Maybe<Array<Scalars["String"]>>;
  user_contains?: Maybe<Scalars["String"]>;
  user_contains_nocase?: Maybe<Scalars["String"]>;
  user_not_contains?: Maybe<Scalars["String"]>;
  user_not_contains_nocase?: Maybe<Scalars["String"]>;
  user_starts_with?: Maybe<Scalars["String"]>;
  user_starts_with_nocase?: Maybe<Scalars["String"]>;
  user_not_starts_with?: Maybe<Scalars["String"]>;
  user_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  user_ends_with?: Maybe<Scalars["String"]>;
  user_ends_with_nocase?: Maybe<Scalars["String"]>;
  user_not_ends_with?: Maybe<Scalars["String"]>;
  user_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  user_?: Maybe<User_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<HoldingState_Filter>>>;
  or?: Maybe<Array<Maybe<HoldingState_Filter>>>;
};

export enum HoldingState_OrderBy {
  Id = "id",
  Amount = "amount",
  Holding = "holding",
  HoldingId = "holding__id",
  HoldingAmount = "holding__amount",
  HoldingSince = "holding__since",
  Timestamp = "timestamp",
  Token = "token",
  TokenId = "token__id",
  TokenCreatedAt = "token__createdAt",
  TokenName = "token__name",
  TokenSymbol = "token__symbol",
  TokenState = "tokenState",
  TokenStateId = "tokenState__id",
  TokenStateBalanceLocked = "tokenState__balanceLocked",
  TokenStateBalancePooled = "tokenState__balancePooled",
  TokenStateCurrentRate = "tokenState__currentRate",
  TokenStateBuyRate = "tokenState__buyRate",
  TokenStateSellRate = "tokenState__sellRate",
  TokenStateSpendRate = "tokenState__spendRate",
  TokenStateSupply = "tokenState__supply",
  TokenStateTimestamp = "tokenState__timestamp",
  TokenStateTotalHolders = "tokenState__totalHolders",
  TokenStateTvl = "tokenState__tvl",
  User = "user",
  UserId = "user__id",
  UserTotalHoldings = "user__totalHoldings",
}

export type Holding_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  amount?: Maybe<Scalars["BigDecimal"]>;
  amount_not?: Maybe<Scalars["BigDecimal"]>;
  amount_gt?: Maybe<Scalars["BigDecimal"]>;
  amount_lt?: Maybe<Scalars["BigDecimal"]>;
  amount_gte?: Maybe<Scalars["BigDecimal"]>;
  amount_lte?: Maybe<Scalars["BigDecimal"]>;
  amount_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  amount_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  since?: Maybe<Scalars["BigInt"]>;
  since_not?: Maybe<Scalars["BigInt"]>;
  since_gt?: Maybe<Scalars["BigInt"]>;
  since_lt?: Maybe<Scalars["BigInt"]>;
  since_gte?: Maybe<Scalars["BigInt"]>;
  since_lte?: Maybe<Scalars["BigInt"]>;
  since_in?: Maybe<Array<Scalars["BigInt"]>>;
  since_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  state?: Maybe<Scalars["String"]>;
  state_not?: Maybe<Scalars["String"]>;
  state_gt?: Maybe<Scalars["String"]>;
  state_lt?: Maybe<Scalars["String"]>;
  state_gte?: Maybe<Scalars["String"]>;
  state_lte?: Maybe<Scalars["String"]>;
  state_in?: Maybe<Array<Scalars["String"]>>;
  state_not_in?: Maybe<Array<Scalars["String"]>>;
  state_contains?: Maybe<Scalars["String"]>;
  state_contains_nocase?: Maybe<Scalars["String"]>;
  state_not_contains?: Maybe<Scalars["String"]>;
  state_not_contains_nocase?: Maybe<Scalars["String"]>;
  state_starts_with?: Maybe<Scalars["String"]>;
  state_starts_with_nocase?: Maybe<Scalars["String"]>;
  state_not_starts_with?: Maybe<Scalars["String"]>;
  state_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  state_ends_with?: Maybe<Scalars["String"]>;
  state_ends_with_nocase?: Maybe<Scalars["String"]>;
  state_not_ends_with?: Maybe<Scalars["String"]>;
  state_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  state_?: Maybe<HoldingState_Filter>;
  stateHistory_?: Maybe<HoldingState_Filter>;
  user?: Maybe<Scalars["String"]>;
  user_not?: Maybe<Scalars["String"]>;
  user_gt?: Maybe<Scalars["String"]>;
  user_lt?: Maybe<Scalars["String"]>;
  user_gte?: Maybe<Scalars["String"]>;
  user_lte?: Maybe<Scalars["String"]>;
  user_in?: Maybe<Array<Scalars["String"]>>;
  user_not_in?: Maybe<Array<Scalars["String"]>>;
  user_contains?: Maybe<Scalars["String"]>;
  user_contains_nocase?: Maybe<Scalars["String"]>;
  user_not_contains?: Maybe<Scalars["String"]>;
  user_not_contains_nocase?: Maybe<Scalars["String"]>;
  user_starts_with?: Maybe<Scalars["String"]>;
  user_starts_with_nocase?: Maybe<Scalars["String"]>;
  user_not_starts_with?: Maybe<Scalars["String"]>;
  user_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  user_ends_with?: Maybe<Scalars["String"]>;
  user_ends_with_nocase?: Maybe<Scalars["String"]>;
  user_not_ends_with?: Maybe<Scalars["String"]>;
  user_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  user_?: Maybe<User_Filter>;
  token?: Maybe<Scalars["String"]>;
  token_not?: Maybe<Scalars["String"]>;
  token_gt?: Maybe<Scalars["String"]>;
  token_lt?: Maybe<Scalars["String"]>;
  token_gte?: Maybe<Scalars["String"]>;
  token_lte?: Maybe<Scalars["String"]>;
  token_in?: Maybe<Array<Scalars["String"]>>;
  token_not_in?: Maybe<Array<Scalars["String"]>>;
  token_contains?: Maybe<Scalars["String"]>;
  token_contains_nocase?: Maybe<Scalars["String"]>;
  token_not_contains?: Maybe<Scalars["String"]>;
  token_not_contains_nocase?: Maybe<Scalars["String"]>;
  token_starts_with?: Maybe<Scalars["String"]>;
  token_starts_with_nocase?: Maybe<Scalars["String"]>;
  token_not_starts_with?: Maybe<Scalars["String"]>;
  token_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  token_ends_with?: Maybe<Scalars["String"]>;
  token_ends_with_nocase?: Maybe<Scalars["String"]>;
  token_not_ends_with?: Maybe<Scalars["String"]>;
  token_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  token_?: Maybe<MeToken_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<Holding_Filter>>>;
  or?: Maybe<Array<Maybe<Holding_Filter>>>;
};

export enum Holding_OrderBy {
  Id = "id",
  Amount = "amount",
  Since = "since",
  State = "state",
  StateId = "state__id",
  StateAmount = "state__amount",
  StateTimestamp = "state__timestamp",
  StateHistory = "stateHistory",
  User = "user",
  UserId = "user__id",
  UserTotalHoldings = "user__totalHoldings",
  Token = "token",
  TokenId = "token__id",
  TokenCreatedAt = "token__createdAt",
  TokenName = "token__name",
  TokenSymbol = "token__symbol",
}

export type HourlyCurrencyPriceCandle = {
  __typename?: "HourlyCurrencyPriceCandle";
  id: Scalars["ID"];
  currency: Currency;
  group: HourlyPriceCandleGroup;
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  open: Scalars["BigDecimal"];
  openRef: CurrencyPrice;
  close: Scalars["BigDecimal"];
  closeRef: CurrencyPrice;
  low: Scalars["BigDecimal"];
  lowRef: CurrencyPrice;
  high: Scalars["BigDecimal"];
  highRef: CurrencyPrice;
};

export type HourlyCurrencyPriceCandle_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  currency?: Maybe<Scalars["String"]>;
  currency_not?: Maybe<Scalars["String"]>;
  currency_gt?: Maybe<Scalars["String"]>;
  currency_lt?: Maybe<Scalars["String"]>;
  currency_gte?: Maybe<Scalars["String"]>;
  currency_lte?: Maybe<Scalars["String"]>;
  currency_in?: Maybe<Array<Scalars["String"]>>;
  currency_not_in?: Maybe<Array<Scalars["String"]>>;
  currency_contains?: Maybe<Scalars["String"]>;
  currency_contains_nocase?: Maybe<Scalars["String"]>;
  currency_not_contains?: Maybe<Scalars["String"]>;
  currency_not_contains_nocase?: Maybe<Scalars["String"]>;
  currency_starts_with?: Maybe<Scalars["String"]>;
  currency_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_starts_with?: Maybe<Scalars["String"]>;
  currency_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_ends_with?: Maybe<Scalars["String"]>;
  currency_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_ends_with?: Maybe<Scalars["String"]>;
  currency_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_?: Maybe<Currency_Filter>;
  group?: Maybe<Scalars["String"]>;
  group_not?: Maybe<Scalars["String"]>;
  group_gt?: Maybe<Scalars["String"]>;
  group_lt?: Maybe<Scalars["String"]>;
  group_gte?: Maybe<Scalars["String"]>;
  group_lte?: Maybe<Scalars["String"]>;
  group_in?: Maybe<Array<Scalars["String"]>>;
  group_not_in?: Maybe<Array<Scalars["String"]>>;
  group_contains?: Maybe<Scalars["String"]>;
  group_contains_nocase?: Maybe<Scalars["String"]>;
  group_not_contains?: Maybe<Scalars["String"]>;
  group_not_contains_nocase?: Maybe<Scalars["String"]>;
  group_starts_with?: Maybe<Scalars["String"]>;
  group_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_not_starts_with?: Maybe<Scalars["String"]>;
  group_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_ends_with?: Maybe<Scalars["String"]>;
  group_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_not_ends_with?: Maybe<Scalars["String"]>;
  group_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_?: Maybe<HourlyPriceCandleGroup_Filter>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  open?: Maybe<Scalars["BigDecimal"]>;
  open_not?: Maybe<Scalars["BigDecimal"]>;
  open_gt?: Maybe<Scalars["BigDecimal"]>;
  open_lt?: Maybe<Scalars["BigDecimal"]>;
  open_gte?: Maybe<Scalars["BigDecimal"]>;
  open_lte?: Maybe<Scalars["BigDecimal"]>;
  open_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  open_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  openRef?: Maybe<Scalars["String"]>;
  openRef_not?: Maybe<Scalars["String"]>;
  openRef_gt?: Maybe<Scalars["String"]>;
  openRef_lt?: Maybe<Scalars["String"]>;
  openRef_gte?: Maybe<Scalars["String"]>;
  openRef_lte?: Maybe<Scalars["String"]>;
  openRef_in?: Maybe<Array<Scalars["String"]>>;
  openRef_not_in?: Maybe<Array<Scalars["String"]>>;
  openRef_contains?: Maybe<Scalars["String"]>;
  openRef_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_not_contains?: Maybe<Scalars["String"]>;
  openRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_starts_with?: Maybe<Scalars["String"]>;
  openRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_starts_with?: Maybe<Scalars["String"]>;
  openRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_ends_with?: Maybe<Scalars["String"]>;
  openRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_ends_with?: Maybe<Scalars["String"]>;
  openRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_?: Maybe<CurrencyPrice_Filter>;
  close?: Maybe<Scalars["BigDecimal"]>;
  close_not?: Maybe<Scalars["BigDecimal"]>;
  close_gt?: Maybe<Scalars["BigDecimal"]>;
  close_lt?: Maybe<Scalars["BigDecimal"]>;
  close_gte?: Maybe<Scalars["BigDecimal"]>;
  close_lte?: Maybe<Scalars["BigDecimal"]>;
  close_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  close_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  closeRef?: Maybe<Scalars["String"]>;
  closeRef_not?: Maybe<Scalars["String"]>;
  closeRef_gt?: Maybe<Scalars["String"]>;
  closeRef_lt?: Maybe<Scalars["String"]>;
  closeRef_gte?: Maybe<Scalars["String"]>;
  closeRef_lte?: Maybe<Scalars["String"]>;
  closeRef_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_not_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_contains?: Maybe<Scalars["String"]>;
  closeRef_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_contains?: Maybe<Scalars["String"]>;
  closeRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_starts_with?: Maybe<Scalars["String"]>;
  closeRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_ends_with?: Maybe<Scalars["String"]>;
  closeRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_?: Maybe<CurrencyPrice_Filter>;
  low?: Maybe<Scalars["BigDecimal"]>;
  low_not?: Maybe<Scalars["BigDecimal"]>;
  low_gt?: Maybe<Scalars["BigDecimal"]>;
  low_lt?: Maybe<Scalars["BigDecimal"]>;
  low_gte?: Maybe<Scalars["BigDecimal"]>;
  low_lte?: Maybe<Scalars["BigDecimal"]>;
  low_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  low_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  lowRef?: Maybe<Scalars["String"]>;
  lowRef_not?: Maybe<Scalars["String"]>;
  lowRef_gt?: Maybe<Scalars["String"]>;
  lowRef_lt?: Maybe<Scalars["String"]>;
  lowRef_gte?: Maybe<Scalars["String"]>;
  lowRef_lte?: Maybe<Scalars["String"]>;
  lowRef_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_not_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_contains?: Maybe<Scalars["String"]>;
  lowRef_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_contains?: Maybe<Scalars["String"]>;
  lowRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_starts_with?: Maybe<Scalars["String"]>;
  lowRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_ends_with?: Maybe<Scalars["String"]>;
  lowRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_?: Maybe<CurrencyPrice_Filter>;
  high?: Maybe<Scalars["BigDecimal"]>;
  high_not?: Maybe<Scalars["BigDecimal"]>;
  high_gt?: Maybe<Scalars["BigDecimal"]>;
  high_lt?: Maybe<Scalars["BigDecimal"]>;
  high_gte?: Maybe<Scalars["BigDecimal"]>;
  high_lte?: Maybe<Scalars["BigDecimal"]>;
  high_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  high_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  highRef?: Maybe<Scalars["String"]>;
  highRef_not?: Maybe<Scalars["String"]>;
  highRef_gt?: Maybe<Scalars["String"]>;
  highRef_lt?: Maybe<Scalars["String"]>;
  highRef_gte?: Maybe<Scalars["String"]>;
  highRef_lte?: Maybe<Scalars["String"]>;
  highRef_in?: Maybe<Array<Scalars["String"]>>;
  highRef_not_in?: Maybe<Array<Scalars["String"]>>;
  highRef_contains?: Maybe<Scalars["String"]>;
  highRef_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_not_contains?: Maybe<Scalars["String"]>;
  highRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_starts_with?: Maybe<Scalars["String"]>;
  highRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_starts_with?: Maybe<Scalars["String"]>;
  highRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_ends_with?: Maybe<Scalars["String"]>;
  highRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_ends_with?: Maybe<Scalars["String"]>;
  highRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_?: Maybe<CurrencyPrice_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<HourlyCurrencyPriceCandle_Filter>>>;
  or?: Maybe<Array<Maybe<HourlyCurrencyPriceCandle_Filter>>>;
};

export enum HourlyCurrencyPriceCandle_OrderBy {
  Id = "id",
  Currency = "currency",
  CurrencyId = "currency__id",
  Group = "group",
  GroupId = "group__id",
  GroupFrom = "group__from",
  GroupTo = "group__to",
  From = "from",
  To = "to",
  Open = "open",
  OpenRef = "openRef",
  OpenRefId = "openRef__id",
  OpenRefPrice = "openRef__price",
  OpenRefTimestamp = "openRef__timestamp",
  Close = "close",
  CloseRef = "closeRef",
  CloseRefId = "closeRef__id",
  CloseRefPrice = "closeRef__price",
  CloseRefTimestamp = "closeRef__timestamp",
  Low = "low",
  LowRef = "lowRef",
  LowRefId = "lowRef__id",
  LowRefPrice = "lowRef__price",
  LowRefTimestamp = "lowRef__timestamp",
  High = "high",
  HighRef = "highRef",
  HighRefId = "highRef__id",
  HighRefPrice = "highRef__price",
  HighRefTimestamp = "highRef__timestamp",
}

export type HourlyMeTokenState = PeriodicMeTokenStateInterface & {
  __typename?: "HourlyMeTokenState";
  id: Scalars["ID"];
  metoken: MeToken;
  start: Scalars["BigInt"];
  end: Scalars["BigInt"];
  first: MeTokenState;
  last: MeTokenState;
};

export type HourlyMeTokenState_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  start?: Maybe<Scalars["BigInt"]>;
  start_not?: Maybe<Scalars["BigInt"]>;
  start_gt?: Maybe<Scalars["BigInt"]>;
  start_lt?: Maybe<Scalars["BigInt"]>;
  start_gte?: Maybe<Scalars["BigInt"]>;
  start_lte?: Maybe<Scalars["BigInt"]>;
  start_in?: Maybe<Array<Scalars["BigInt"]>>;
  start_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  end?: Maybe<Scalars["BigInt"]>;
  end_not?: Maybe<Scalars["BigInt"]>;
  end_gt?: Maybe<Scalars["BigInt"]>;
  end_lt?: Maybe<Scalars["BigInt"]>;
  end_gte?: Maybe<Scalars["BigInt"]>;
  end_lte?: Maybe<Scalars["BigInt"]>;
  end_in?: Maybe<Array<Scalars["BigInt"]>>;
  end_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  first?: Maybe<Scalars["String"]>;
  first_not?: Maybe<Scalars["String"]>;
  first_gt?: Maybe<Scalars["String"]>;
  first_lt?: Maybe<Scalars["String"]>;
  first_gte?: Maybe<Scalars["String"]>;
  first_lte?: Maybe<Scalars["String"]>;
  first_in?: Maybe<Array<Scalars["String"]>>;
  first_not_in?: Maybe<Array<Scalars["String"]>>;
  first_contains?: Maybe<Scalars["String"]>;
  first_contains_nocase?: Maybe<Scalars["String"]>;
  first_not_contains?: Maybe<Scalars["String"]>;
  first_not_contains_nocase?: Maybe<Scalars["String"]>;
  first_starts_with?: Maybe<Scalars["String"]>;
  first_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_not_starts_with?: Maybe<Scalars["String"]>;
  first_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_ends_with?: Maybe<Scalars["String"]>;
  first_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_not_ends_with?: Maybe<Scalars["String"]>;
  first_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_?: Maybe<MeTokenState_Filter>;
  last?: Maybe<Scalars["String"]>;
  last_not?: Maybe<Scalars["String"]>;
  last_gt?: Maybe<Scalars["String"]>;
  last_lt?: Maybe<Scalars["String"]>;
  last_gte?: Maybe<Scalars["String"]>;
  last_lte?: Maybe<Scalars["String"]>;
  last_in?: Maybe<Array<Scalars["String"]>>;
  last_not_in?: Maybe<Array<Scalars["String"]>>;
  last_contains?: Maybe<Scalars["String"]>;
  last_contains_nocase?: Maybe<Scalars["String"]>;
  last_not_contains?: Maybe<Scalars["String"]>;
  last_not_contains_nocase?: Maybe<Scalars["String"]>;
  last_starts_with?: Maybe<Scalars["String"]>;
  last_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_not_starts_with?: Maybe<Scalars["String"]>;
  last_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_ends_with?: Maybe<Scalars["String"]>;
  last_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_not_ends_with?: Maybe<Scalars["String"]>;
  last_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_?: Maybe<MeTokenState_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<HourlyMeTokenState_Filter>>>;
  or?: Maybe<Array<Maybe<HourlyMeTokenState_Filter>>>;
};

export enum HourlyMeTokenState_OrderBy {
  Id = "id",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  Start = "start",
  End = "end",
  First = "first",
  FirstId = "first__id",
  FirstBalanceLocked = "first__balanceLocked",
  FirstBalancePooled = "first__balancePooled",
  FirstCurrentRate = "first__currentRate",
  FirstBuyRate = "first__buyRate",
  FirstSellRate = "first__sellRate",
  FirstSpendRate = "first__spendRate",
  FirstSupply = "first__supply",
  FirstTimestamp = "first__timestamp",
  FirstTotalHolders = "first__totalHolders",
  FirstTvl = "first__tvl",
  Last = "last",
  LastId = "last__id",
  LastBalanceLocked = "last__balanceLocked",
  LastBalancePooled = "last__balancePooled",
  LastCurrentRate = "last__currentRate",
  LastBuyRate = "last__buyRate",
  LastSellRate = "last__sellRate",
  LastSpendRate = "last__spendRate",
  LastSupply = "last__supply",
  LastTimestamp = "last__timestamp",
  LastTotalHolders = "last__totalHolders",
  LastTvl = "last__tvl",
}

export type HourlyPriceCandleGroup = {
  __typename?: "HourlyPriceCandleGroup";
  id: Scalars["ID"];
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  currencyCandles: Array<HourlyCurrencyPriceCandle>;
};

export type HourlyPriceCandleGroupCurrencyCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyCurrencyPriceCandle_Filter>;
};

export type HourlyPriceCandleGroup_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  currencyCandles_?: Maybe<HourlyCurrencyPriceCandle_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<HourlyPriceCandleGroup_Filter>>>;
  or?: Maybe<Array<Maybe<HourlyPriceCandleGroup_Filter>>>;
};

export enum HourlyPriceCandleGroup_OrderBy {
  Id = "id",
  From = "from",
  To = "to",
  CurrencyCandles = "currencyCandles",
}

export type Hub = {
  __typename?: "Hub";
  id: Scalars["ID"];
  active: Scalars["Boolean"];
  asset: Scalars["Bytes"];
  meTokens?: Maybe<Array<MeToken>>;
  owner: Scalars["Bytes"];
  refundRatio: Scalars["BigInt"];
  targetRefundRatio?: Maybe<Scalars["BigInt"]>;
  updating: Scalars["Boolean"];
  vault: Scalars["Bytes"];
};

export type HubMeTokensArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MeToken_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MeToken_Filter>;
};

export type Hub_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  active?: Maybe<Scalars["Boolean"]>;
  active_not?: Maybe<Scalars["Boolean"]>;
  active_in?: Maybe<Array<Scalars["Boolean"]>>;
  active_not_in?: Maybe<Array<Scalars["Boolean"]>>;
  asset?: Maybe<Scalars["Bytes"]>;
  asset_not?: Maybe<Scalars["Bytes"]>;
  asset_gt?: Maybe<Scalars["Bytes"]>;
  asset_lt?: Maybe<Scalars["Bytes"]>;
  asset_gte?: Maybe<Scalars["Bytes"]>;
  asset_lte?: Maybe<Scalars["Bytes"]>;
  asset_in?: Maybe<Array<Scalars["Bytes"]>>;
  asset_not_in?: Maybe<Array<Scalars["Bytes"]>>;
  asset_contains?: Maybe<Scalars["Bytes"]>;
  asset_not_contains?: Maybe<Scalars["Bytes"]>;
  meTokens_?: Maybe<MeToken_Filter>;
  owner?: Maybe<Scalars["Bytes"]>;
  owner_not?: Maybe<Scalars["Bytes"]>;
  owner_gt?: Maybe<Scalars["Bytes"]>;
  owner_lt?: Maybe<Scalars["Bytes"]>;
  owner_gte?: Maybe<Scalars["Bytes"]>;
  owner_lte?: Maybe<Scalars["Bytes"]>;
  owner_in?: Maybe<Array<Scalars["Bytes"]>>;
  owner_not_in?: Maybe<Array<Scalars["Bytes"]>>;
  owner_contains?: Maybe<Scalars["Bytes"]>;
  owner_not_contains?: Maybe<Scalars["Bytes"]>;
  refundRatio?: Maybe<Scalars["BigInt"]>;
  refundRatio_not?: Maybe<Scalars["BigInt"]>;
  refundRatio_gt?: Maybe<Scalars["BigInt"]>;
  refundRatio_lt?: Maybe<Scalars["BigInt"]>;
  refundRatio_gte?: Maybe<Scalars["BigInt"]>;
  refundRatio_lte?: Maybe<Scalars["BigInt"]>;
  refundRatio_in?: Maybe<Array<Scalars["BigInt"]>>;
  refundRatio_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  targetRefundRatio?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_not?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_gt?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_lt?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_gte?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_lte?: Maybe<Scalars["BigInt"]>;
  targetRefundRatio_in?: Maybe<Array<Scalars["BigInt"]>>;
  targetRefundRatio_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  updating?: Maybe<Scalars["Boolean"]>;
  updating_not?: Maybe<Scalars["Boolean"]>;
  updating_in?: Maybe<Array<Scalars["Boolean"]>>;
  updating_not_in?: Maybe<Array<Scalars["Boolean"]>>;
  vault?: Maybe<Scalars["Bytes"]>;
  vault_not?: Maybe<Scalars["Bytes"]>;
  vault_gt?: Maybe<Scalars["Bytes"]>;
  vault_lt?: Maybe<Scalars["Bytes"]>;
  vault_gte?: Maybe<Scalars["Bytes"]>;
  vault_lte?: Maybe<Scalars["Bytes"]>;
  vault_in?: Maybe<Array<Scalars["Bytes"]>>;
  vault_not_in?: Maybe<Array<Scalars["Bytes"]>>;
  vault_contains?: Maybe<Scalars["Bytes"]>;
  vault_not_contains?: Maybe<Scalars["Bytes"]>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<Hub_Filter>>>;
  or?: Maybe<Array<Maybe<Hub_Filter>>>;
};

export enum Hub_OrderBy {
  Id = "id",
  Active = "active",
  Asset = "asset",
  MeTokens = "meTokens",
  Owner = "owner",
  RefundRatio = "refundRatio",
  TargetRefundRatio = "targetRefundRatio",
  Updating = "updating",
  Vault = "vault",
}

export type MeToken = {
  __typename?: "MeToken";
  id: Scalars["ID"];
  collateralToken: CollateralToken;
  createdAt: Scalars["BigInt"];
  holdings?: Maybe<Array<Holding>>;
  hub: Hub;
  name: Scalars["String"];
  owner: User;
  previousOwner?: Maybe<User>;
  state: MeTokenState;
  symbol: Scalars["String"];
  transactions?: Maybe<Array<TokenTransaction>>;
  hourlyStates: Array<HourlyMeTokenState>;
  dailyStates: Array<DailyMeTokenState>;
  monthlyStates: Array<MonthlyMeTokenState>;
};

export type MeTokenHoldingsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Holding_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Holding_Filter>;
};

export type MeTokenTransactionsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<TokenTransaction_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<TokenTransaction_Filter>;
};

export type MeTokenHourlyStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyMeTokenState_Filter>;
};

export type MeTokenDailyStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyMeTokenState_Filter>;
};

export type MeTokenMonthlyStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyMeTokenState_Filter>;
};

export type MeTokenState = {
  __typename?: "MeTokenState";
  id: Scalars["ID"];
  balanceLocked: Scalars["BigDecimal"];
  balancePooled: Scalars["BigDecimal"];
  currencyPrices: Array<CurrencyPrice>;
  currentRate: Scalars["BigDecimal"];
  buyRate: Scalars["BigDecimal"];
  sellRate: Scalars["BigDecimal"];
  spendRate: Scalars["BigDecimal"];
  metoken: MeToken;
  supply: Scalars["BigDecimal"];
  timestamp: Scalars["BigInt"];
  totalHolders?: Maybe<Scalars["BigInt"]>;
  tvl?: Maybe<Scalars["BigDecimal"]>;
};

export type MeTokenStateCurrencyPricesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<CurrencyPrice_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CurrencyPrice_Filter>;
};

export type MeTokenState_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  balanceLocked?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_not?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_gt?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_lt?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_gte?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_lte?: Maybe<Scalars["BigDecimal"]>;
  balanceLocked_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  balanceLocked_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  balancePooled?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_not?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_gt?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_lt?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_gte?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_lte?: Maybe<Scalars["BigDecimal"]>;
  balancePooled_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  balancePooled_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  currencyPrices?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_not?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_contains?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_not_contains?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_not_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  currencyPrices_?: Maybe<CurrencyPrice_Filter>;
  currentRate?: Maybe<Scalars["BigDecimal"]>;
  currentRate_not?: Maybe<Scalars["BigDecimal"]>;
  currentRate_gt?: Maybe<Scalars["BigDecimal"]>;
  currentRate_lt?: Maybe<Scalars["BigDecimal"]>;
  currentRate_gte?: Maybe<Scalars["BigDecimal"]>;
  currentRate_lte?: Maybe<Scalars["BigDecimal"]>;
  currentRate_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  currentRate_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  buyRate?: Maybe<Scalars["BigDecimal"]>;
  buyRate_not?: Maybe<Scalars["BigDecimal"]>;
  buyRate_gt?: Maybe<Scalars["BigDecimal"]>;
  buyRate_lt?: Maybe<Scalars["BigDecimal"]>;
  buyRate_gte?: Maybe<Scalars["BigDecimal"]>;
  buyRate_lte?: Maybe<Scalars["BigDecimal"]>;
  buyRate_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  buyRate_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  sellRate?: Maybe<Scalars["BigDecimal"]>;
  sellRate_not?: Maybe<Scalars["BigDecimal"]>;
  sellRate_gt?: Maybe<Scalars["BigDecimal"]>;
  sellRate_lt?: Maybe<Scalars["BigDecimal"]>;
  sellRate_gte?: Maybe<Scalars["BigDecimal"]>;
  sellRate_lte?: Maybe<Scalars["BigDecimal"]>;
  sellRate_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  sellRate_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  spendRate?: Maybe<Scalars["BigDecimal"]>;
  spendRate_not?: Maybe<Scalars["BigDecimal"]>;
  spendRate_gt?: Maybe<Scalars["BigDecimal"]>;
  spendRate_lt?: Maybe<Scalars["BigDecimal"]>;
  spendRate_gte?: Maybe<Scalars["BigDecimal"]>;
  spendRate_lte?: Maybe<Scalars["BigDecimal"]>;
  spendRate_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  spendRate_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  supply?: Maybe<Scalars["BigDecimal"]>;
  supply_not?: Maybe<Scalars["BigDecimal"]>;
  supply_gt?: Maybe<Scalars["BigDecimal"]>;
  supply_lt?: Maybe<Scalars["BigDecimal"]>;
  supply_gte?: Maybe<Scalars["BigDecimal"]>;
  supply_lte?: Maybe<Scalars["BigDecimal"]>;
  supply_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  supply_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  timestamp?: Maybe<Scalars["BigInt"]>;
  timestamp_not?: Maybe<Scalars["BigInt"]>;
  timestamp_gt?: Maybe<Scalars["BigInt"]>;
  timestamp_lt?: Maybe<Scalars["BigInt"]>;
  timestamp_gte?: Maybe<Scalars["BigInt"]>;
  timestamp_lte?: Maybe<Scalars["BigInt"]>;
  timestamp_in?: Maybe<Array<Scalars["BigInt"]>>;
  timestamp_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  totalHolders?: Maybe<Scalars["BigInt"]>;
  totalHolders_not?: Maybe<Scalars["BigInt"]>;
  totalHolders_gt?: Maybe<Scalars["BigInt"]>;
  totalHolders_lt?: Maybe<Scalars["BigInt"]>;
  totalHolders_gte?: Maybe<Scalars["BigInt"]>;
  totalHolders_lte?: Maybe<Scalars["BigInt"]>;
  totalHolders_in?: Maybe<Array<Scalars["BigInt"]>>;
  totalHolders_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  tvl?: Maybe<Scalars["BigDecimal"]>;
  tvl_not?: Maybe<Scalars["BigDecimal"]>;
  tvl_gt?: Maybe<Scalars["BigDecimal"]>;
  tvl_lt?: Maybe<Scalars["BigDecimal"]>;
  tvl_gte?: Maybe<Scalars["BigDecimal"]>;
  tvl_lte?: Maybe<Scalars["BigDecimal"]>;
  tvl_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  tvl_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<MeTokenState_Filter>>>;
  or?: Maybe<Array<Maybe<MeTokenState_Filter>>>;
};

export enum MeTokenState_OrderBy {
  Id = "id",
  BalanceLocked = "balanceLocked",
  BalancePooled = "balancePooled",
  CurrencyPrices = "currencyPrices",
  CurrentRate = "currentRate",
  BuyRate = "buyRate",
  SellRate = "sellRate",
  SpendRate = "spendRate",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  Supply = "supply",
  Timestamp = "timestamp",
  TotalHolders = "totalHolders",
  Tvl = "tvl",
}

export type MeToken_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  collateralToken?: Maybe<Scalars["String"]>;
  collateralToken_not?: Maybe<Scalars["String"]>;
  collateralToken_gt?: Maybe<Scalars["String"]>;
  collateralToken_lt?: Maybe<Scalars["String"]>;
  collateralToken_gte?: Maybe<Scalars["String"]>;
  collateralToken_lte?: Maybe<Scalars["String"]>;
  collateralToken_in?: Maybe<Array<Scalars["String"]>>;
  collateralToken_not_in?: Maybe<Array<Scalars["String"]>>;
  collateralToken_contains?: Maybe<Scalars["String"]>;
  collateralToken_contains_nocase?: Maybe<Scalars["String"]>;
  collateralToken_not_contains?: Maybe<Scalars["String"]>;
  collateralToken_not_contains_nocase?: Maybe<Scalars["String"]>;
  collateralToken_starts_with?: Maybe<Scalars["String"]>;
  collateralToken_starts_with_nocase?: Maybe<Scalars["String"]>;
  collateralToken_not_starts_with?: Maybe<Scalars["String"]>;
  collateralToken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  collateralToken_ends_with?: Maybe<Scalars["String"]>;
  collateralToken_ends_with_nocase?: Maybe<Scalars["String"]>;
  collateralToken_not_ends_with?: Maybe<Scalars["String"]>;
  collateralToken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  collateralToken_?: Maybe<CollateralToken_Filter>;
  createdAt?: Maybe<Scalars["BigInt"]>;
  createdAt_not?: Maybe<Scalars["BigInt"]>;
  createdAt_gt?: Maybe<Scalars["BigInt"]>;
  createdAt_lt?: Maybe<Scalars["BigInt"]>;
  createdAt_gte?: Maybe<Scalars["BigInt"]>;
  createdAt_lte?: Maybe<Scalars["BigInt"]>;
  createdAt_in?: Maybe<Array<Scalars["BigInt"]>>;
  createdAt_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  holdings_?: Maybe<Holding_Filter>;
  hub?: Maybe<Scalars["String"]>;
  hub_not?: Maybe<Scalars["String"]>;
  hub_gt?: Maybe<Scalars["String"]>;
  hub_lt?: Maybe<Scalars["String"]>;
  hub_gte?: Maybe<Scalars["String"]>;
  hub_lte?: Maybe<Scalars["String"]>;
  hub_in?: Maybe<Array<Scalars["String"]>>;
  hub_not_in?: Maybe<Array<Scalars["String"]>>;
  hub_contains?: Maybe<Scalars["String"]>;
  hub_contains_nocase?: Maybe<Scalars["String"]>;
  hub_not_contains?: Maybe<Scalars["String"]>;
  hub_not_contains_nocase?: Maybe<Scalars["String"]>;
  hub_starts_with?: Maybe<Scalars["String"]>;
  hub_starts_with_nocase?: Maybe<Scalars["String"]>;
  hub_not_starts_with?: Maybe<Scalars["String"]>;
  hub_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  hub_ends_with?: Maybe<Scalars["String"]>;
  hub_ends_with_nocase?: Maybe<Scalars["String"]>;
  hub_not_ends_with?: Maybe<Scalars["String"]>;
  hub_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  hub_?: Maybe<Hub_Filter>;
  name?: Maybe<Scalars["String"]>;
  name_not?: Maybe<Scalars["String"]>;
  name_gt?: Maybe<Scalars["String"]>;
  name_lt?: Maybe<Scalars["String"]>;
  name_gte?: Maybe<Scalars["String"]>;
  name_lte?: Maybe<Scalars["String"]>;
  name_in?: Maybe<Array<Scalars["String"]>>;
  name_not_in?: Maybe<Array<Scalars["String"]>>;
  name_contains?: Maybe<Scalars["String"]>;
  name_contains_nocase?: Maybe<Scalars["String"]>;
  name_not_contains?: Maybe<Scalars["String"]>;
  name_not_contains_nocase?: Maybe<Scalars["String"]>;
  name_starts_with?: Maybe<Scalars["String"]>;
  name_starts_with_nocase?: Maybe<Scalars["String"]>;
  name_not_starts_with?: Maybe<Scalars["String"]>;
  name_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  name_ends_with?: Maybe<Scalars["String"]>;
  name_ends_with_nocase?: Maybe<Scalars["String"]>;
  name_not_ends_with?: Maybe<Scalars["String"]>;
  name_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  owner?: Maybe<Scalars["String"]>;
  owner_not?: Maybe<Scalars["String"]>;
  owner_gt?: Maybe<Scalars["String"]>;
  owner_lt?: Maybe<Scalars["String"]>;
  owner_gte?: Maybe<Scalars["String"]>;
  owner_lte?: Maybe<Scalars["String"]>;
  owner_in?: Maybe<Array<Scalars["String"]>>;
  owner_not_in?: Maybe<Array<Scalars["String"]>>;
  owner_contains?: Maybe<Scalars["String"]>;
  owner_contains_nocase?: Maybe<Scalars["String"]>;
  owner_not_contains?: Maybe<Scalars["String"]>;
  owner_not_contains_nocase?: Maybe<Scalars["String"]>;
  owner_starts_with?: Maybe<Scalars["String"]>;
  owner_starts_with_nocase?: Maybe<Scalars["String"]>;
  owner_not_starts_with?: Maybe<Scalars["String"]>;
  owner_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  owner_ends_with?: Maybe<Scalars["String"]>;
  owner_ends_with_nocase?: Maybe<Scalars["String"]>;
  owner_not_ends_with?: Maybe<Scalars["String"]>;
  owner_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  owner_?: Maybe<User_Filter>;
  previousOwner?: Maybe<Scalars["String"]>;
  previousOwner_not?: Maybe<Scalars["String"]>;
  previousOwner_gt?: Maybe<Scalars["String"]>;
  previousOwner_lt?: Maybe<Scalars["String"]>;
  previousOwner_gte?: Maybe<Scalars["String"]>;
  previousOwner_lte?: Maybe<Scalars["String"]>;
  previousOwner_in?: Maybe<Array<Scalars["String"]>>;
  previousOwner_not_in?: Maybe<Array<Scalars["String"]>>;
  previousOwner_contains?: Maybe<Scalars["String"]>;
  previousOwner_contains_nocase?: Maybe<Scalars["String"]>;
  previousOwner_not_contains?: Maybe<Scalars["String"]>;
  previousOwner_not_contains_nocase?: Maybe<Scalars["String"]>;
  previousOwner_starts_with?: Maybe<Scalars["String"]>;
  previousOwner_starts_with_nocase?: Maybe<Scalars["String"]>;
  previousOwner_not_starts_with?: Maybe<Scalars["String"]>;
  previousOwner_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  previousOwner_ends_with?: Maybe<Scalars["String"]>;
  previousOwner_ends_with_nocase?: Maybe<Scalars["String"]>;
  previousOwner_not_ends_with?: Maybe<Scalars["String"]>;
  previousOwner_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  previousOwner_?: Maybe<User_Filter>;
  state?: Maybe<Scalars["String"]>;
  state_not?: Maybe<Scalars["String"]>;
  state_gt?: Maybe<Scalars["String"]>;
  state_lt?: Maybe<Scalars["String"]>;
  state_gte?: Maybe<Scalars["String"]>;
  state_lte?: Maybe<Scalars["String"]>;
  state_in?: Maybe<Array<Scalars["String"]>>;
  state_not_in?: Maybe<Array<Scalars["String"]>>;
  state_contains?: Maybe<Scalars["String"]>;
  state_contains_nocase?: Maybe<Scalars["String"]>;
  state_not_contains?: Maybe<Scalars["String"]>;
  state_not_contains_nocase?: Maybe<Scalars["String"]>;
  state_starts_with?: Maybe<Scalars["String"]>;
  state_starts_with_nocase?: Maybe<Scalars["String"]>;
  state_not_starts_with?: Maybe<Scalars["String"]>;
  state_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  state_ends_with?: Maybe<Scalars["String"]>;
  state_ends_with_nocase?: Maybe<Scalars["String"]>;
  state_not_ends_with?: Maybe<Scalars["String"]>;
  state_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  state_?: Maybe<MeTokenState_Filter>;
  symbol?: Maybe<Scalars["String"]>;
  symbol_not?: Maybe<Scalars["String"]>;
  symbol_gt?: Maybe<Scalars["String"]>;
  symbol_lt?: Maybe<Scalars["String"]>;
  symbol_gte?: Maybe<Scalars["String"]>;
  symbol_lte?: Maybe<Scalars["String"]>;
  symbol_in?: Maybe<Array<Scalars["String"]>>;
  symbol_not_in?: Maybe<Array<Scalars["String"]>>;
  symbol_contains?: Maybe<Scalars["String"]>;
  symbol_contains_nocase?: Maybe<Scalars["String"]>;
  symbol_not_contains?: Maybe<Scalars["String"]>;
  symbol_not_contains_nocase?: Maybe<Scalars["String"]>;
  symbol_starts_with?: Maybe<Scalars["String"]>;
  symbol_starts_with_nocase?: Maybe<Scalars["String"]>;
  symbol_not_starts_with?: Maybe<Scalars["String"]>;
  symbol_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  symbol_ends_with?: Maybe<Scalars["String"]>;
  symbol_ends_with_nocase?: Maybe<Scalars["String"]>;
  symbol_not_ends_with?: Maybe<Scalars["String"]>;
  symbol_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  transactions_?: Maybe<TokenTransaction_Filter>;
  hourlyStates_?: Maybe<HourlyMeTokenState_Filter>;
  dailyStates_?: Maybe<DailyMeTokenState_Filter>;
  monthlyStates_?: Maybe<MonthlyMeTokenState_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<MeToken_Filter>>>;
  or?: Maybe<Array<Maybe<MeToken_Filter>>>;
};

export enum MeToken_OrderBy {
  Id = "id",
  CollateralToken = "collateralToken",
  CollateralTokenId = "collateralToken__id",
  CreatedAt = "createdAt",
  Holdings = "holdings",
  Hub = "hub",
  HubId = "hub__id",
  HubActive = "hub__active",
  HubAsset = "hub__asset",
  HubOwner = "hub__owner",
  HubRefundRatio = "hub__refundRatio",
  HubTargetRefundRatio = "hub__targetRefundRatio",
  HubUpdating = "hub__updating",
  HubVault = "hub__vault",
  Name = "name",
  Owner = "owner",
  OwnerId = "owner__id",
  OwnerTotalHoldings = "owner__totalHoldings",
  PreviousOwner = "previousOwner",
  PreviousOwnerId = "previousOwner__id",
  PreviousOwnerTotalHoldings = "previousOwner__totalHoldings",
  State = "state",
  StateId = "state__id",
  StateBalanceLocked = "state__balanceLocked",
  StateBalancePooled = "state__balancePooled",
  StateCurrentRate = "state__currentRate",
  StateBuyRate = "state__buyRate",
  StateSellRate = "state__sellRate",
  StateSpendRate = "state__spendRate",
  StateSupply = "state__supply",
  StateTimestamp = "state__timestamp",
  StateTotalHolders = "state__totalHolders",
  StateTvl = "state__tvl",
  Symbol = "symbol",
  Transactions = "transactions",
  HourlyStates = "hourlyStates",
  DailyStates = "dailyStates",
  MonthlyStates = "monthlyStates",
}

export type MonthlyCurrencyPriceCandle = {
  __typename?: "MonthlyCurrencyPriceCandle";
  id: Scalars["ID"];
  currency: Currency;
  group: MonthlyPriceCandleGroup;
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  open: Scalars["BigDecimal"];
  openRef: CurrencyPrice;
  close: Scalars["BigDecimal"];
  closeRef: CurrencyPrice;
  low: Scalars["BigDecimal"];
  lowRef: CurrencyPrice;
  high: Scalars["BigDecimal"];
  highRef: CurrencyPrice;
};

export type MonthlyCurrencyPriceCandle_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  currency?: Maybe<Scalars["String"]>;
  currency_not?: Maybe<Scalars["String"]>;
  currency_gt?: Maybe<Scalars["String"]>;
  currency_lt?: Maybe<Scalars["String"]>;
  currency_gte?: Maybe<Scalars["String"]>;
  currency_lte?: Maybe<Scalars["String"]>;
  currency_in?: Maybe<Array<Scalars["String"]>>;
  currency_not_in?: Maybe<Array<Scalars["String"]>>;
  currency_contains?: Maybe<Scalars["String"]>;
  currency_contains_nocase?: Maybe<Scalars["String"]>;
  currency_not_contains?: Maybe<Scalars["String"]>;
  currency_not_contains_nocase?: Maybe<Scalars["String"]>;
  currency_starts_with?: Maybe<Scalars["String"]>;
  currency_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_starts_with?: Maybe<Scalars["String"]>;
  currency_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  currency_ends_with?: Maybe<Scalars["String"]>;
  currency_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_not_ends_with?: Maybe<Scalars["String"]>;
  currency_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  currency_?: Maybe<Currency_Filter>;
  group?: Maybe<Scalars["String"]>;
  group_not?: Maybe<Scalars["String"]>;
  group_gt?: Maybe<Scalars["String"]>;
  group_lt?: Maybe<Scalars["String"]>;
  group_gte?: Maybe<Scalars["String"]>;
  group_lte?: Maybe<Scalars["String"]>;
  group_in?: Maybe<Array<Scalars["String"]>>;
  group_not_in?: Maybe<Array<Scalars["String"]>>;
  group_contains?: Maybe<Scalars["String"]>;
  group_contains_nocase?: Maybe<Scalars["String"]>;
  group_not_contains?: Maybe<Scalars["String"]>;
  group_not_contains_nocase?: Maybe<Scalars["String"]>;
  group_starts_with?: Maybe<Scalars["String"]>;
  group_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_not_starts_with?: Maybe<Scalars["String"]>;
  group_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  group_ends_with?: Maybe<Scalars["String"]>;
  group_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_not_ends_with?: Maybe<Scalars["String"]>;
  group_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  group_?: Maybe<MonthlyPriceCandleGroup_Filter>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  open?: Maybe<Scalars["BigDecimal"]>;
  open_not?: Maybe<Scalars["BigDecimal"]>;
  open_gt?: Maybe<Scalars["BigDecimal"]>;
  open_lt?: Maybe<Scalars["BigDecimal"]>;
  open_gte?: Maybe<Scalars["BigDecimal"]>;
  open_lte?: Maybe<Scalars["BigDecimal"]>;
  open_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  open_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  openRef?: Maybe<Scalars["String"]>;
  openRef_not?: Maybe<Scalars["String"]>;
  openRef_gt?: Maybe<Scalars["String"]>;
  openRef_lt?: Maybe<Scalars["String"]>;
  openRef_gte?: Maybe<Scalars["String"]>;
  openRef_lte?: Maybe<Scalars["String"]>;
  openRef_in?: Maybe<Array<Scalars["String"]>>;
  openRef_not_in?: Maybe<Array<Scalars["String"]>>;
  openRef_contains?: Maybe<Scalars["String"]>;
  openRef_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_not_contains?: Maybe<Scalars["String"]>;
  openRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  openRef_starts_with?: Maybe<Scalars["String"]>;
  openRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_starts_with?: Maybe<Scalars["String"]>;
  openRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  openRef_ends_with?: Maybe<Scalars["String"]>;
  openRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_not_ends_with?: Maybe<Scalars["String"]>;
  openRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  openRef_?: Maybe<CurrencyPrice_Filter>;
  close?: Maybe<Scalars["BigDecimal"]>;
  close_not?: Maybe<Scalars["BigDecimal"]>;
  close_gt?: Maybe<Scalars["BigDecimal"]>;
  close_lt?: Maybe<Scalars["BigDecimal"]>;
  close_gte?: Maybe<Scalars["BigDecimal"]>;
  close_lte?: Maybe<Scalars["BigDecimal"]>;
  close_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  close_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  closeRef?: Maybe<Scalars["String"]>;
  closeRef_not?: Maybe<Scalars["String"]>;
  closeRef_gt?: Maybe<Scalars["String"]>;
  closeRef_lt?: Maybe<Scalars["String"]>;
  closeRef_gte?: Maybe<Scalars["String"]>;
  closeRef_lte?: Maybe<Scalars["String"]>;
  closeRef_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_not_in?: Maybe<Array<Scalars["String"]>>;
  closeRef_contains?: Maybe<Scalars["String"]>;
  closeRef_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_contains?: Maybe<Scalars["String"]>;
  closeRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  closeRef_starts_with?: Maybe<Scalars["String"]>;
  closeRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with?: Maybe<Scalars["String"]>;
  closeRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_ends_with?: Maybe<Scalars["String"]>;
  closeRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with?: Maybe<Scalars["String"]>;
  closeRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  closeRef_?: Maybe<CurrencyPrice_Filter>;
  low?: Maybe<Scalars["BigDecimal"]>;
  low_not?: Maybe<Scalars["BigDecimal"]>;
  low_gt?: Maybe<Scalars["BigDecimal"]>;
  low_lt?: Maybe<Scalars["BigDecimal"]>;
  low_gte?: Maybe<Scalars["BigDecimal"]>;
  low_lte?: Maybe<Scalars["BigDecimal"]>;
  low_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  low_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  lowRef?: Maybe<Scalars["String"]>;
  lowRef_not?: Maybe<Scalars["String"]>;
  lowRef_gt?: Maybe<Scalars["String"]>;
  lowRef_lt?: Maybe<Scalars["String"]>;
  lowRef_gte?: Maybe<Scalars["String"]>;
  lowRef_lte?: Maybe<Scalars["String"]>;
  lowRef_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_not_in?: Maybe<Array<Scalars["String"]>>;
  lowRef_contains?: Maybe<Scalars["String"]>;
  lowRef_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_contains?: Maybe<Scalars["String"]>;
  lowRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  lowRef_starts_with?: Maybe<Scalars["String"]>;
  lowRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with?: Maybe<Scalars["String"]>;
  lowRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_ends_with?: Maybe<Scalars["String"]>;
  lowRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with?: Maybe<Scalars["String"]>;
  lowRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  lowRef_?: Maybe<CurrencyPrice_Filter>;
  high?: Maybe<Scalars["BigDecimal"]>;
  high_not?: Maybe<Scalars["BigDecimal"]>;
  high_gt?: Maybe<Scalars["BigDecimal"]>;
  high_lt?: Maybe<Scalars["BigDecimal"]>;
  high_gte?: Maybe<Scalars["BigDecimal"]>;
  high_lte?: Maybe<Scalars["BigDecimal"]>;
  high_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  high_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  highRef?: Maybe<Scalars["String"]>;
  highRef_not?: Maybe<Scalars["String"]>;
  highRef_gt?: Maybe<Scalars["String"]>;
  highRef_lt?: Maybe<Scalars["String"]>;
  highRef_gte?: Maybe<Scalars["String"]>;
  highRef_lte?: Maybe<Scalars["String"]>;
  highRef_in?: Maybe<Array<Scalars["String"]>>;
  highRef_not_in?: Maybe<Array<Scalars["String"]>>;
  highRef_contains?: Maybe<Scalars["String"]>;
  highRef_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_not_contains?: Maybe<Scalars["String"]>;
  highRef_not_contains_nocase?: Maybe<Scalars["String"]>;
  highRef_starts_with?: Maybe<Scalars["String"]>;
  highRef_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_starts_with?: Maybe<Scalars["String"]>;
  highRef_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  highRef_ends_with?: Maybe<Scalars["String"]>;
  highRef_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_not_ends_with?: Maybe<Scalars["String"]>;
  highRef_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  highRef_?: Maybe<CurrencyPrice_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<MonthlyCurrencyPriceCandle_Filter>>>;
  or?: Maybe<Array<Maybe<MonthlyCurrencyPriceCandle_Filter>>>;
};

export enum MonthlyCurrencyPriceCandle_OrderBy {
  Id = "id",
  Currency = "currency",
  CurrencyId = "currency__id",
  Group = "group",
  GroupId = "group__id",
  GroupFrom = "group__from",
  GroupTo = "group__to",
  From = "from",
  To = "to",
  Open = "open",
  OpenRef = "openRef",
  OpenRefId = "openRef__id",
  OpenRefPrice = "openRef__price",
  OpenRefTimestamp = "openRef__timestamp",
  Close = "close",
  CloseRef = "closeRef",
  CloseRefId = "closeRef__id",
  CloseRefPrice = "closeRef__price",
  CloseRefTimestamp = "closeRef__timestamp",
  Low = "low",
  LowRef = "lowRef",
  LowRefId = "lowRef__id",
  LowRefPrice = "lowRef__price",
  LowRefTimestamp = "lowRef__timestamp",
  High = "high",
  HighRef = "highRef",
  HighRefId = "highRef__id",
  HighRefPrice = "highRef__price",
  HighRefTimestamp = "highRef__timestamp",
}

export type MonthlyMeTokenState = PeriodicMeTokenStateInterface & {
  __typename?: "MonthlyMeTokenState";
  id: Scalars["ID"];
  metoken: MeToken;
  start: Scalars["BigInt"];
  end: Scalars["BigInt"];
  first: MeTokenState;
  last: MeTokenState;
};

export type MonthlyMeTokenState_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  start?: Maybe<Scalars["BigInt"]>;
  start_not?: Maybe<Scalars["BigInt"]>;
  start_gt?: Maybe<Scalars["BigInt"]>;
  start_lt?: Maybe<Scalars["BigInt"]>;
  start_gte?: Maybe<Scalars["BigInt"]>;
  start_lte?: Maybe<Scalars["BigInt"]>;
  start_in?: Maybe<Array<Scalars["BigInt"]>>;
  start_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  end?: Maybe<Scalars["BigInt"]>;
  end_not?: Maybe<Scalars["BigInt"]>;
  end_gt?: Maybe<Scalars["BigInt"]>;
  end_lt?: Maybe<Scalars["BigInt"]>;
  end_gte?: Maybe<Scalars["BigInt"]>;
  end_lte?: Maybe<Scalars["BigInt"]>;
  end_in?: Maybe<Array<Scalars["BigInt"]>>;
  end_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  first?: Maybe<Scalars["String"]>;
  first_not?: Maybe<Scalars["String"]>;
  first_gt?: Maybe<Scalars["String"]>;
  first_lt?: Maybe<Scalars["String"]>;
  first_gte?: Maybe<Scalars["String"]>;
  first_lte?: Maybe<Scalars["String"]>;
  first_in?: Maybe<Array<Scalars["String"]>>;
  first_not_in?: Maybe<Array<Scalars["String"]>>;
  first_contains?: Maybe<Scalars["String"]>;
  first_contains_nocase?: Maybe<Scalars["String"]>;
  first_not_contains?: Maybe<Scalars["String"]>;
  first_not_contains_nocase?: Maybe<Scalars["String"]>;
  first_starts_with?: Maybe<Scalars["String"]>;
  first_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_not_starts_with?: Maybe<Scalars["String"]>;
  first_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_ends_with?: Maybe<Scalars["String"]>;
  first_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_not_ends_with?: Maybe<Scalars["String"]>;
  first_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_?: Maybe<MeTokenState_Filter>;
  last?: Maybe<Scalars["String"]>;
  last_not?: Maybe<Scalars["String"]>;
  last_gt?: Maybe<Scalars["String"]>;
  last_lt?: Maybe<Scalars["String"]>;
  last_gte?: Maybe<Scalars["String"]>;
  last_lte?: Maybe<Scalars["String"]>;
  last_in?: Maybe<Array<Scalars["String"]>>;
  last_not_in?: Maybe<Array<Scalars["String"]>>;
  last_contains?: Maybe<Scalars["String"]>;
  last_contains_nocase?: Maybe<Scalars["String"]>;
  last_not_contains?: Maybe<Scalars["String"]>;
  last_not_contains_nocase?: Maybe<Scalars["String"]>;
  last_starts_with?: Maybe<Scalars["String"]>;
  last_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_not_starts_with?: Maybe<Scalars["String"]>;
  last_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_ends_with?: Maybe<Scalars["String"]>;
  last_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_not_ends_with?: Maybe<Scalars["String"]>;
  last_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_?: Maybe<MeTokenState_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<MonthlyMeTokenState_Filter>>>;
  or?: Maybe<Array<Maybe<MonthlyMeTokenState_Filter>>>;
};

export enum MonthlyMeTokenState_OrderBy {
  Id = "id",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  Start = "start",
  End = "end",
  First = "first",
  FirstId = "first__id",
  FirstBalanceLocked = "first__balanceLocked",
  FirstBalancePooled = "first__balancePooled",
  FirstCurrentRate = "first__currentRate",
  FirstBuyRate = "first__buyRate",
  FirstSellRate = "first__sellRate",
  FirstSpendRate = "first__spendRate",
  FirstSupply = "first__supply",
  FirstTimestamp = "first__timestamp",
  FirstTotalHolders = "first__totalHolders",
  FirstTvl = "first__tvl",
  Last = "last",
  LastId = "last__id",
  LastBalanceLocked = "last__balanceLocked",
  LastBalancePooled = "last__balancePooled",
  LastCurrentRate = "last__currentRate",
  LastBuyRate = "last__buyRate",
  LastSellRate = "last__sellRate",
  LastSpendRate = "last__spendRate",
  LastSupply = "last__supply",
  LastTimestamp = "last__timestamp",
  LastTotalHolders = "last__totalHolders",
  LastTvl = "last__tvl",
}

export type MonthlyPriceCandleGroup = {
  __typename?: "MonthlyPriceCandleGroup";
  id: Scalars["ID"];
  from: Scalars["BigInt"];
  to: Scalars["BigInt"];
  currencyCandles: Array<MonthlyCurrencyPriceCandle>;
};

export type MonthlyPriceCandleGroupCurrencyCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
};

export type MonthlyPriceCandleGroup_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  from?: Maybe<Scalars["BigInt"]>;
  from_not?: Maybe<Scalars["BigInt"]>;
  from_gt?: Maybe<Scalars["BigInt"]>;
  from_lt?: Maybe<Scalars["BigInt"]>;
  from_gte?: Maybe<Scalars["BigInt"]>;
  from_lte?: Maybe<Scalars["BigInt"]>;
  from_in?: Maybe<Array<Scalars["BigInt"]>>;
  from_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  to?: Maybe<Scalars["BigInt"]>;
  to_not?: Maybe<Scalars["BigInt"]>;
  to_gt?: Maybe<Scalars["BigInt"]>;
  to_lt?: Maybe<Scalars["BigInt"]>;
  to_gte?: Maybe<Scalars["BigInt"]>;
  to_lte?: Maybe<Scalars["BigInt"]>;
  to_in?: Maybe<Array<Scalars["BigInt"]>>;
  to_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  currencyCandles_?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<MonthlyPriceCandleGroup_Filter>>>;
  or?: Maybe<Array<Maybe<MonthlyPriceCandleGroup_Filter>>>;
};

export enum MonthlyPriceCandleGroup_OrderBy {
  Id = "id",
  From = "from",
  To = "to",
  CurrencyCandles = "currencyCandles",
}

/** Defines the order direction, either ascending or descending */
export enum OrderDirection {
  Asc = "asc",
  Desc = "desc",
}

export type PeriodicMeTokenStateInterface = {
  id: Scalars["ID"];
  metoken: MeToken;
  start: Scalars["BigInt"];
  end: Scalars["BigInt"];
  first: MeTokenState;
  last: MeTokenState;
};

export type PeriodicMeTokenStateInterface_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  start?: Maybe<Scalars["BigInt"]>;
  start_not?: Maybe<Scalars["BigInt"]>;
  start_gt?: Maybe<Scalars["BigInt"]>;
  start_lt?: Maybe<Scalars["BigInt"]>;
  start_gte?: Maybe<Scalars["BigInt"]>;
  start_lte?: Maybe<Scalars["BigInt"]>;
  start_in?: Maybe<Array<Scalars["BigInt"]>>;
  start_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  end?: Maybe<Scalars["BigInt"]>;
  end_not?: Maybe<Scalars["BigInt"]>;
  end_gt?: Maybe<Scalars["BigInt"]>;
  end_lt?: Maybe<Scalars["BigInt"]>;
  end_gte?: Maybe<Scalars["BigInt"]>;
  end_lte?: Maybe<Scalars["BigInt"]>;
  end_in?: Maybe<Array<Scalars["BigInt"]>>;
  end_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  first?: Maybe<Scalars["String"]>;
  first_not?: Maybe<Scalars["String"]>;
  first_gt?: Maybe<Scalars["String"]>;
  first_lt?: Maybe<Scalars["String"]>;
  first_gte?: Maybe<Scalars["String"]>;
  first_lte?: Maybe<Scalars["String"]>;
  first_in?: Maybe<Array<Scalars["String"]>>;
  first_not_in?: Maybe<Array<Scalars["String"]>>;
  first_contains?: Maybe<Scalars["String"]>;
  first_contains_nocase?: Maybe<Scalars["String"]>;
  first_not_contains?: Maybe<Scalars["String"]>;
  first_not_contains_nocase?: Maybe<Scalars["String"]>;
  first_starts_with?: Maybe<Scalars["String"]>;
  first_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_not_starts_with?: Maybe<Scalars["String"]>;
  first_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  first_ends_with?: Maybe<Scalars["String"]>;
  first_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_not_ends_with?: Maybe<Scalars["String"]>;
  first_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  first_?: Maybe<MeTokenState_Filter>;
  last?: Maybe<Scalars["String"]>;
  last_not?: Maybe<Scalars["String"]>;
  last_gt?: Maybe<Scalars["String"]>;
  last_lt?: Maybe<Scalars["String"]>;
  last_gte?: Maybe<Scalars["String"]>;
  last_lte?: Maybe<Scalars["String"]>;
  last_in?: Maybe<Array<Scalars["String"]>>;
  last_not_in?: Maybe<Array<Scalars["String"]>>;
  last_contains?: Maybe<Scalars["String"]>;
  last_contains_nocase?: Maybe<Scalars["String"]>;
  last_not_contains?: Maybe<Scalars["String"]>;
  last_not_contains_nocase?: Maybe<Scalars["String"]>;
  last_starts_with?: Maybe<Scalars["String"]>;
  last_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_not_starts_with?: Maybe<Scalars["String"]>;
  last_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  last_ends_with?: Maybe<Scalars["String"]>;
  last_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_not_ends_with?: Maybe<Scalars["String"]>;
  last_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  last_?: Maybe<MeTokenState_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<PeriodicMeTokenStateInterface_Filter>>>;
  or?: Maybe<Array<Maybe<PeriodicMeTokenStateInterface_Filter>>>;
};

export enum PeriodicMeTokenStateInterface_OrderBy {
  Id = "id",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  Start = "start",
  End = "end",
  First = "first",
  FirstId = "first__id",
  FirstBalanceLocked = "first__balanceLocked",
  FirstBalancePooled = "first__balancePooled",
  FirstCurrentRate = "first__currentRate",
  FirstBuyRate = "first__buyRate",
  FirstSellRate = "first__sellRate",
  FirstSpendRate = "first__spendRate",
  FirstSupply = "first__supply",
  FirstTimestamp = "first__timestamp",
  FirstTotalHolders = "first__totalHolders",
  FirstTvl = "first__tvl",
  Last = "last",
  LastId = "last__id",
  LastBalanceLocked = "last__balanceLocked",
  LastBalancePooled = "last__balancePooled",
  LastCurrentRate = "last__currentRate",
  LastBuyRate = "last__buyRate",
  LastSellRate = "last__sellRate",
  LastSpendRate = "last__spendRate",
  LastSupply = "last__supply",
  LastTimestamp = "last__timestamp",
  LastTotalHolders = "last__totalHolders",
  LastTvl = "last__tvl",
}

export type Query = {
  __typename?: "Query";
  eacaggregatorProxy?: Maybe<EacAggregatorProxy>;
  eacaggregatorProxies: Array<EacAggregatorProxy>;
  collateralToken?: Maybe<CollateralToken>;
  collateralTokens: Array<CollateralToken>;
  cron?: Maybe<Cron>;
  crons: Array<Cron>;
  currency?: Maybe<Currency>;
  currencies: Array<Currency>;
  currencyPrice?: Maybe<CurrencyPrice>;
  currencyPrices: Array<CurrencyPrice>;
  hourlyCurrencyPriceCandle?: Maybe<HourlyCurrencyPriceCandle>;
  hourlyCurrencyPriceCandles: Array<HourlyCurrencyPriceCandle>;
  dailyCurrencyPriceCandle?: Maybe<DailyCurrencyPriceCandle>;
  dailyCurrencyPriceCandles: Array<DailyCurrencyPriceCandle>;
  monthlyCurrencyPriceCandle?: Maybe<MonthlyCurrencyPriceCandle>;
  monthlyCurrencyPriceCandles: Array<MonthlyCurrencyPriceCandle>;
  hourlyPriceCandleGroup?: Maybe<HourlyPriceCandleGroup>;
  hourlyPriceCandleGroups: Array<HourlyPriceCandleGroup>;
  dailyPriceCandleGroup?: Maybe<DailyPriceCandleGroup>;
  dailyPriceCandleGroups: Array<DailyPriceCandleGroup>;
  monthlyPriceCandleGroup?: Maybe<MonthlyPriceCandleGroup>;
  monthlyPriceCandleGroups: Array<MonthlyPriceCandleGroup>;
  holding?: Maybe<Holding>;
  holdings: Array<Holding>;
  holdingState?: Maybe<HoldingState>;
  holdingStates: Array<HoldingState>;
  hub?: Maybe<Hub>;
  hubs: Array<Hub>;
  meToken?: Maybe<MeToken>;
  meTokens: Array<MeToken>;
  meTokenState?: Maybe<MeTokenState>;
  meTokenStates: Array<MeTokenState>;
  hourlyMeTokenState?: Maybe<HourlyMeTokenState>;
  hourlyMeTokenStates: Array<HourlyMeTokenState>;
  dailyMeTokenState?: Maybe<DailyMeTokenState>;
  dailyMeTokenStates: Array<DailyMeTokenState>;
  monthlyMeTokenState?: Maybe<MonthlyMeTokenState>;
  monthlyMeTokenStates: Array<MonthlyMeTokenState>;
  tokenTransaction?: Maybe<TokenTransaction>;
  tokenTransactions: Array<TokenTransaction>;
  user?: Maybe<User>;
  users: Array<User>;
  periodicMeTokenStateInterface?: Maybe<PeriodicMeTokenStateInterface>;
  periodicMeTokenStateInterfaces: Array<PeriodicMeTokenStateInterface>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};

export type QueryEacaggregatorProxyArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryEacaggregatorProxiesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<EacAggregatorProxy_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EacAggregatorProxy_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCollateralTokenArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCollateralTokensArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<CollateralToken_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CollateralToken_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCronArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCronsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Cron_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Cron_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCurrencyArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCurrenciesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Currency_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Currency_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCurrencyPriceArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCurrencyPricesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<CurrencyPrice_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CurrencyPrice_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHoldingArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHoldingsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Holding_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Holding_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHoldingStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHoldingStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HoldingState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HoldingState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHubArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHubsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Hub_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Hub_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMeTokenArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMeTokensArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MeToken_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MeToken_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryHourlyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryDailyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryMonthlyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryTokenTransactionArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryTokenTransactionsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<TokenTransaction_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<TokenTransaction_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryUserArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryUsersArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<User_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<User_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryPeriodicMeTokenStateInterfaceArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryPeriodicMeTokenStateInterfacesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<PeriodicMeTokenStateInterface_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PeriodicMeTokenStateInterface_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type Query_MetaArgs = {
  block?: Maybe<Block_Height>;
};

export type Subscription = {
  __typename?: "Subscription";
  eacaggregatorProxy?: Maybe<EacAggregatorProxy>;
  eacaggregatorProxies: Array<EacAggregatorProxy>;
  collateralToken?: Maybe<CollateralToken>;
  collateralTokens: Array<CollateralToken>;
  cron?: Maybe<Cron>;
  crons: Array<Cron>;
  currency?: Maybe<Currency>;
  currencies: Array<Currency>;
  currencyPrice?: Maybe<CurrencyPrice>;
  currencyPrices: Array<CurrencyPrice>;
  hourlyCurrencyPriceCandle?: Maybe<HourlyCurrencyPriceCandle>;
  hourlyCurrencyPriceCandles: Array<HourlyCurrencyPriceCandle>;
  dailyCurrencyPriceCandle?: Maybe<DailyCurrencyPriceCandle>;
  dailyCurrencyPriceCandles: Array<DailyCurrencyPriceCandle>;
  monthlyCurrencyPriceCandle?: Maybe<MonthlyCurrencyPriceCandle>;
  monthlyCurrencyPriceCandles: Array<MonthlyCurrencyPriceCandle>;
  hourlyPriceCandleGroup?: Maybe<HourlyPriceCandleGroup>;
  hourlyPriceCandleGroups: Array<HourlyPriceCandleGroup>;
  dailyPriceCandleGroup?: Maybe<DailyPriceCandleGroup>;
  dailyPriceCandleGroups: Array<DailyPriceCandleGroup>;
  monthlyPriceCandleGroup?: Maybe<MonthlyPriceCandleGroup>;
  monthlyPriceCandleGroups: Array<MonthlyPriceCandleGroup>;
  holding?: Maybe<Holding>;
  holdings: Array<Holding>;
  holdingState?: Maybe<HoldingState>;
  holdingStates: Array<HoldingState>;
  hub?: Maybe<Hub>;
  hubs: Array<Hub>;
  meToken?: Maybe<MeToken>;
  meTokens: Array<MeToken>;
  meTokenState?: Maybe<MeTokenState>;
  meTokenStates: Array<MeTokenState>;
  hourlyMeTokenState?: Maybe<HourlyMeTokenState>;
  hourlyMeTokenStates: Array<HourlyMeTokenState>;
  dailyMeTokenState?: Maybe<DailyMeTokenState>;
  dailyMeTokenStates: Array<DailyMeTokenState>;
  monthlyMeTokenState?: Maybe<MonthlyMeTokenState>;
  monthlyMeTokenStates: Array<MonthlyMeTokenState>;
  tokenTransaction?: Maybe<TokenTransaction>;
  tokenTransactions: Array<TokenTransaction>;
  user?: Maybe<User>;
  users: Array<User>;
  periodicMeTokenStateInterface?: Maybe<PeriodicMeTokenStateInterface>;
  periodicMeTokenStateInterfaces: Array<PeriodicMeTokenStateInterface>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};

export type SubscriptionEacaggregatorProxyArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionEacaggregatorProxiesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<EacAggregatorProxy_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EacAggregatorProxy_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCollateralTokenArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCollateralTokensArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<CollateralToken_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CollateralToken_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCronArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCronsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Cron_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Cron_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCurrencyArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCurrenciesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Currency_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Currency_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCurrencyPriceArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCurrencyPricesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<CurrencyPrice_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CurrencyPrice_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyCurrencyPriceCandleArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyCurrencyPriceCandlesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyCurrencyPriceCandle_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyCurrencyPriceCandle_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyPriceCandleGroupArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyPriceCandleGroupsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyPriceCandleGroup_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyPriceCandleGroup_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHoldingArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHoldingsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Holding_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Holding_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHoldingStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHoldingStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HoldingState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HoldingState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHubArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHubsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Hub_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Hub_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMeTokenArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMeTokensArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MeToken_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MeToken_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionHourlyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<HourlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<HourlyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionDailyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<DailyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<DailyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyMeTokenStateArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionMonthlyMeTokenStatesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<MonthlyMeTokenState_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<MonthlyMeTokenState_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionTokenTransactionArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionTokenTransactionsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<TokenTransaction_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<TokenTransaction_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionUserArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionUsersArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<User_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<User_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionPeriodicMeTokenStateInterfaceArgs = {
  id: Scalars["ID"];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionPeriodicMeTokenStateInterfacesArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<PeriodicMeTokenStateInterface_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PeriodicMeTokenStateInterface_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};

export type Subscription_MetaArgs = {
  block?: Maybe<Block_Height>;
};

export type TokenTransaction = {
  __typename?: "TokenTransaction";
  id: Scalars["ID"];
  type?: Maybe<TransactionType>;
  from: Scalars["Bytes"];
  to: Scalars["Bytes"];
  collateralAmount: Scalars["BigDecimal"];
  metoken: MeToken;
  metokenAmount: Scalars["BigDecimal"];
  timestamp: Scalars["BigInt"];
};

export type TokenTransaction_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  type?: Maybe<TransactionType>;
  type_not?: Maybe<TransactionType>;
  type_in?: Maybe<Array<TransactionType>>;
  type_not_in?: Maybe<Array<TransactionType>>;
  from?: Maybe<Scalars["Bytes"]>;
  from_not?: Maybe<Scalars["Bytes"]>;
  from_gt?: Maybe<Scalars["Bytes"]>;
  from_lt?: Maybe<Scalars["Bytes"]>;
  from_gte?: Maybe<Scalars["Bytes"]>;
  from_lte?: Maybe<Scalars["Bytes"]>;
  from_in?: Maybe<Array<Scalars["Bytes"]>>;
  from_not_in?: Maybe<Array<Scalars["Bytes"]>>;
  from_contains?: Maybe<Scalars["Bytes"]>;
  from_not_contains?: Maybe<Scalars["Bytes"]>;
  to?: Maybe<Scalars["Bytes"]>;
  to_not?: Maybe<Scalars["Bytes"]>;
  to_gt?: Maybe<Scalars["Bytes"]>;
  to_lt?: Maybe<Scalars["Bytes"]>;
  to_gte?: Maybe<Scalars["Bytes"]>;
  to_lte?: Maybe<Scalars["Bytes"]>;
  to_in?: Maybe<Array<Scalars["Bytes"]>>;
  to_not_in?: Maybe<Array<Scalars["Bytes"]>>;
  to_contains?: Maybe<Scalars["Bytes"]>;
  to_not_contains?: Maybe<Scalars["Bytes"]>;
  collateralAmount?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_not?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_gt?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_lt?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_gte?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_lte?: Maybe<Scalars["BigDecimal"]>;
  collateralAmount_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  collateralAmount_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  metokenAmount?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_not?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_gt?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_lt?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_gte?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_lte?: Maybe<Scalars["BigDecimal"]>;
  metokenAmount_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  metokenAmount_not_in?: Maybe<Array<Scalars["BigDecimal"]>>;
  timestamp?: Maybe<Scalars["BigInt"]>;
  timestamp_not?: Maybe<Scalars["BigInt"]>;
  timestamp_gt?: Maybe<Scalars["BigInt"]>;
  timestamp_lt?: Maybe<Scalars["BigInt"]>;
  timestamp_gte?: Maybe<Scalars["BigInt"]>;
  timestamp_lte?: Maybe<Scalars["BigInt"]>;
  timestamp_in?: Maybe<Array<Scalars["BigInt"]>>;
  timestamp_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<TokenTransaction_Filter>>>;
  or?: Maybe<Array<Maybe<TokenTransaction_Filter>>>;
};

export enum TokenTransaction_OrderBy {
  Id = "id",
  Type = "type",
  From = "from",
  To = "to",
  CollateralAmount = "collateralAmount",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  MetokenAmount = "metokenAmount",
  Timestamp = "timestamp",
}

export enum TransactionType {
  TokenBought = "token_bought",
  TokenSold = "token_sold",
  TokenSpent = "token_spent",
  TokenTransferred = "token_transferred",
}

export type User = {
  __typename?: "User";
  id: Scalars["ID"];
  holdings?: Maybe<Array<Holding>>;
  metoken?: Maybe<MeToken>;
  totalHoldings?: Maybe<Scalars["BigInt"]>;
  transactions?: Maybe<Array<TokenTransaction>>;
};

export type UserHoldingsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<Holding_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Holding_Filter>;
};

export type UserTransactionsArgs = {
  skip?: Maybe<Scalars["Int"]>;
  first?: Maybe<Scalars["Int"]>;
  orderBy?: Maybe<TokenTransaction_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<TokenTransaction_Filter>;
};

export type User_Filter = {
  id?: Maybe<Scalars["ID"]>;
  id_not?: Maybe<Scalars["ID"]>;
  id_gt?: Maybe<Scalars["ID"]>;
  id_lt?: Maybe<Scalars["ID"]>;
  id_gte?: Maybe<Scalars["ID"]>;
  id_lte?: Maybe<Scalars["ID"]>;
  id_in?: Maybe<Array<Scalars["ID"]>>;
  id_not_in?: Maybe<Array<Scalars["ID"]>>;
  holdings_?: Maybe<Holding_Filter>;
  metoken?: Maybe<Scalars["String"]>;
  metoken_not?: Maybe<Scalars["String"]>;
  metoken_gt?: Maybe<Scalars["String"]>;
  metoken_lt?: Maybe<Scalars["String"]>;
  metoken_gte?: Maybe<Scalars["String"]>;
  metoken_lte?: Maybe<Scalars["String"]>;
  metoken_in?: Maybe<Array<Scalars["String"]>>;
  metoken_not_in?: Maybe<Array<Scalars["String"]>>;
  metoken_contains?: Maybe<Scalars["String"]>;
  metoken_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_not_contains?: Maybe<Scalars["String"]>;
  metoken_not_contains_nocase?: Maybe<Scalars["String"]>;
  metoken_starts_with?: Maybe<Scalars["String"]>;
  metoken_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_starts_with?: Maybe<Scalars["String"]>;
  metoken_not_starts_with_nocase?: Maybe<Scalars["String"]>;
  metoken_ends_with?: Maybe<Scalars["String"]>;
  metoken_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_not_ends_with?: Maybe<Scalars["String"]>;
  metoken_not_ends_with_nocase?: Maybe<Scalars["String"]>;
  metoken_?: Maybe<MeToken_Filter>;
  totalHoldings?: Maybe<Scalars["BigInt"]>;
  totalHoldings_not?: Maybe<Scalars["BigInt"]>;
  totalHoldings_gt?: Maybe<Scalars["BigInt"]>;
  totalHoldings_lt?: Maybe<Scalars["BigInt"]>;
  totalHoldings_gte?: Maybe<Scalars["BigInt"]>;
  totalHoldings_lte?: Maybe<Scalars["BigInt"]>;
  totalHoldings_in?: Maybe<Array<Scalars["BigInt"]>>;
  totalHoldings_not_in?: Maybe<Array<Scalars["BigInt"]>>;
  transactions?: Maybe<Array<Scalars["String"]>>;
  transactions_not?: Maybe<Array<Scalars["String"]>>;
  transactions_contains?: Maybe<Array<Scalars["String"]>>;
  transactions_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  transactions_not_contains?: Maybe<Array<Scalars["String"]>>;
  transactions_not_contains_nocase?: Maybe<Array<Scalars["String"]>>;
  transactions_?: Maybe<TokenTransaction_Filter>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
  and?: Maybe<Array<Maybe<User_Filter>>>;
  or?: Maybe<Array<Maybe<User_Filter>>>;
};

export enum User_OrderBy {
  Id = "id",
  Holdings = "holdings",
  Metoken = "metoken",
  MetokenId = "metoken__id",
  MetokenCreatedAt = "metoken__createdAt",
  MetokenName = "metoken__name",
  MetokenSymbol = "metoken__symbol",
  TotalHoldings = "totalHoldings",
  Transactions = "transactions",
}

export type _Block_ = {
  __typename?: "_Block_";
  /** The hash of the block */
  hash?: Maybe<Scalars["Bytes"]>;
  /** The block number */
  number: Scalars["Int"];
  /** Integer representation of the timestamp stored in blocks for the chain */
  timestamp?: Maybe<Scalars["Int"]>;
};

/** The type for the top-level _meta field */
export type _Meta_ = {
  __typename?: "_Meta_";
  /**
   * Information about a specific subgraph block. The hash of the block
   * will be null if the _meta field has a block constraint that asks for
   * a block number. It will be filled if the _meta field has no block constraint
   * and therefore asks for the latest  block
   */
  block: _Block_;
  /** The deployment ID */
  deployment: Scalars["String"];
  /** If `true`, the subgraph encountered indexing errors at some past block */
  hasIndexingErrors: Scalars["Boolean"];
};

export enum _SubgraphErrorPolicy_ {
  /** Data will be returned even if the subgraph has indexing errors */
  Allow = "allow",
  /** If the subgraph has indexing errors, data will be omitted. The default. */
  Deny = "deny",
}

export type DailyCurrencyPriceCandlesDetailsFragment = {
  __typename?: "DailyCurrencyPriceCandle";
} & Pick<DailyCurrencyPriceCandle, "id" | "close" | "to">;

export type HoldingStateDetailsFragment = { __typename?: "Holding" } & Pick<Holding, "id"> & {
    state: { __typename?: "HoldingState" } & Pick<HoldingState, "amount">;
    firstState?: Maybe<Array<{ __typename?: "HoldingState" } & Pick<HoldingState, "amount">>>;
    token: { __typename?: "MeToken" } & Pick<MeToken, "id"> & {
        state: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate" | "sellRate">;
        before: Array<
          { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
              last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate">;
            }
        >;
        after: Array<
          { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
              last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate">;
            }
        >;
      };
  };

export type HourlyCurrencyPriceCandlesDetailsFragment = {
  __typename?: "HourlyCurrencyPriceCandle";
} & Pick<HourlyCurrencyPriceCandle, "id" | "close" | "to">;

export type HubDetailsFragment = { __typename?: "Hub" } & Pick<
  Hub,
  "id" | "active" | "asset" | "owner" | "refundRatio" | "updating" | "vault"
>;

export type DailyTokenHistoryDetailsFragment = { __typename?: "DailyMeTokenState" } & Pick<
  DailyMeTokenState,
  "id" | "start" | "end"
> & {
    first: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "currentRate" | "id" | "sellRate" | "totalHolders" | "tvl"
    >;
    last: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "currentRate" | "id" | "sellRate" | "totalHolders" | "tvl"
    >;
  };

export type HourlyTokenHistoryDetailsFragment = { __typename?: "HourlyMeTokenState" } & Pick<
  HourlyMeTokenState,
  "id" | "start" | "end"
> & {
    last: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "currentRate" | "id" | "sellRate" | "totalHolders" | "tvl"
    >;
  };

export type HourlyMeTokenDetailsFragment = { __typename?: "MeToken" } & Pick<
  MeToken,
  "id" | "createdAt" | "symbol"
> & {
    after: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    before: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    owner: { __typename?: "User" } & Pick<User, "id">;
    state: { __typename?: "MeTokenState" } & Pick<MeTokenState, "timestamp" | "tvl">;
  };

export type DailyMeTokenDetailsFragment = { __typename?: "MeToken" } & Pick<
  MeToken,
  "id" | "createdAt" | "symbol"
> & {
    after: Array<
      { __typename?: "DailyMeTokenState" } & Pick<DailyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    before: Array<
      { __typename?: "DailyMeTokenState" } & Pick<DailyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    owner: { __typename?: "User" } & Pick<User, "id">;
    state: { __typename?: "MeTokenState" } & Pick<MeTokenState, "timestamp" | "tvl">;
  };

export type MeTokenDetailsFragment = { __typename?: "MeToken" } & Pick<
  MeToken,
  "id" | "name" | "symbol"
> & {
    hub: { __typename?: "Hub" } & Pick<Hub, "id">;
    owner: { __typename?: "User" } & Pick<User, "id">;
    state: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "balanceLocked" | "balancePooled" | "supply" | "totalHolders" | "tvl"
    >;
  };

export type MeTokenWeeklyDetailsFragment = { __typename?: "MeToken" } & Pick<
  MeToken,
  "id" | "name" | "symbol"
> & {
    after: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    before: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "tvl">;
        }
    >;
    hub: { __typename?: "Hub" } & Pick<Hub, "id">;
    owner: { __typename?: "User" } & Pick<User, "id">;
    state: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "balanceLocked" | "balancePooled" | "supply" | "totalHolders" | "tvl"
    >;
  };

export type LatestMeTokenStateDetailsFragment = { __typename?: "MeToken" } & Pick<MeToken, "id"> & {
    state: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate" | "sellRate" | "tvl">;
  };

export type MeTokenHoldingDetailsFragment = { __typename?: "MeToken" } & Pick<
  MeToken,
  "id" | "symbol"
> & {
    holdings?: Maybe<
      Array<
        { __typename?: "Holding" } & Pick<Holding, "amount"> & {
            user: { __typename?: "User" } & Pick<User, "id">;
          }
      >
    >;
    owner: { __typename?: "User" } & Pick<User, "totalHoldings"> & {
        holdings?: Maybe<
          Array<
            { __typename?: "Holding" } & Pick<Holding, "amount"> & {
                token: { __typename?: "MeToken" } & Pick<MeToken, "symbol"> & {
                    owner: { __typename?: "User" } & Pick<User, "id">;
                  };
              }
          >
        >;
      };
    state: { __typename?: "MeTokenState" } & Pick<
      MeTokenState,
      "currentRate" | "supply" | "totalHolders"
    >;
    after: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate">;
        }
    >;
    before: Array<
      { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end"> & {
          last: { __typename?: "MeTokenState" } & Pick<MeTokenState, "currentRate">;
        }
    >;
  };

export type ProfileOverviewDetailsFragment = { __typename?: "User" } & Pick<User, "id"> & {
    holdings?: Maybe<
      Array<
        { __typename?: "Holding" } & Pick<Holding, "id"> & {
            state: { __typename?: "HoldingState" } & Pick<HoldingState, "amount">;
            token: { __typename?: "MeToken" } & Pick<MeToken, "id"> & {
                owner: { __typename?: "User" } & Pick<User, "id">;
                before: Array<
                  { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end">
                >;
                after: Array<
                  { __typename?: "HourlyMeTokenState" } & Pick<HourlyMeTokenState, "end">
                >;
                state: { __typename?: "MeTokenState" } & Pick<
                  MeTokenState,
                  "currentRate" | "timestamp" | "sellRate" | "supply" | "tvl"
                >;
              };
          }
      >
    >;
    metoken?: Maybe<
      { __typename?: "MeToken" } & Pick<MeToken, "id"> & {
          state: { __typename?: "MeTokenState" } & Pick<
            MeTokenState,
            "timestamp" | "totalHolders" | "tvl"
          >;
        }
    >;
  };

export type PortfolioHistoryDetailsFragment = { __typename?: "User" } & Pick<User, "id"> & {
    holdings?: Maybe<
      Array<
        { __typename?: "Holding" } & Pick<Holding, "id"> & {
            state: { __typename?: "HoldingState" } & Pick<HoldingState, "amount"> & {
                tokenState?: Maybe<
                  { __typename?: "MeTokenState" } & Pick<
                    MeTokenState,
                    "balanceLocked" | "balancePooled" | "currentRate" | "sellRate" | "supply"
                  >
                >;
              };
            stateHistory?: Maybe<
              Array<
                { __typename?: "HoldingState" } & Pick<HoldingState, "amount" | "timestamp"> & {
                    tokenState?: Maybe<
                      { __typename?: "MeTokenState" } & Pick<
                        MeTokenState,
                        "balanceLocked" | "balancePooled" | "currentRate" | "sellRate" | "supply"
                      >
                    >;
                  }
              >
            >;
            startState?: Maybe<
              Array<
                { __typename?: "HoldingState" } & Pick<HoldingState, "amount" | "timestamp"> & {
                    tokenState?: Maybe<
                      { __typename?: "MeTokenState" } & Pick<
                        MeTokenState,
                        "balanceLocked" | "balancePooled" | "currentRate" | "sellRate" | "supply"
                      >
                    >;
                  }
              >
            >;
          }
      >
    >;
  };

export type TransactionDetailsFragment = { __typename?: "TokenTransaction" } & Pick<
  TokenTransaction,
  "id" | "type" | "from" | "to" | "collateralAmount" | "metokenAmount" | "timestamp"
>;

export type TopHolderDetailsFragment = { __typename?: "Holding" } & Pick<
  Holding,
  "id" | "amount"
> & { user: { __typename?: "User" } & Pick<User, "id"> };

export type UserHoldingStateHistoryDetailsFragment = { __typename?: "User" } & Pick<User, "id"> & {
    holdings?: Maybe<
      Array<
        { __typename?: "Holding" } & Pick<Holding, "id"> & {
            after?: Maybe<
              Array<{ __typename?: "HoldingState" } & Pick<HoldingState, "amount" | "timestamp">>
            >;
            before?: Maybe<
              Array<{ __typename?: "HoldingState" } & Pick<HoldingState, "amount" | "timestamp">>
            >;
          }
      >
    >;
  };

export type GetHourlyHoldingHistoryQueryVariables = Exact<{
  limit: Scalars["Int"];
  user: Scalars["ID"];
  metoken: Scalars["String"];
  startTime: Scalars["BigInt"];
  holdingId: Scalars["ID"];
}>;

export type GetHourlyHoldingHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "HourlyCurrencyPriceCandle" } & HourlyCurrencyPriceCandlesDetailsFragment
  >;
  user?: Maybe<{ __typename?: "User" } & UserHoldingStateHistoryDetailsFragment>;
  after: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
  before: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
};

export type GetDailyHoldingHistoryQueryVariables = Exact<{
  limit: Scalars["Int"];
  user: Scalars["ID"];
  metoken: Scalars["String"];
  startTime: Scalars["BigInt"];
  holdingId: Scalars["ID"];
}>;

export type GetDailyHoldingHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "DailyCurrencyPriceCandle" } & DailyCurrencyPriceCandlesDetailsFragment
  >;
  user?: Maybe<{ __typename?: "User" } & UserHoldingStateHistoryDetailsFragment>;
  after: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
  before: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
};

export type GetHoldingStateQueryVariables = Exact<{
  limit: Scalars["Int"];
  id: Scalars["ID"];
  metoken: Scalars["ID"];
  weekStart: Scalars["BigInt"];
}>;

export type GetHoldingStateQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "HourlyCurrencyPriceCandle" } & HourlyCurrencyPriceCandlesDetailsFragment
  >;
  holding?: Maybe<{ __typename?: "Holding" } & HoldingStateDetailsFragment>;
  meToken?: Maybe<{ __typename?: "MeToken" } & MeTokenHoldingDetailsFragment>;
};

export type GetMeTokenHoldersQueryVariables = Exact<{
  limit: Scalars["Int"];
  meTokenAddress: Scalars["ID"];
  weekStart: Scalars["BigInt"];
}>;

export type GetMeTokenHoldersQuery = { __typename?: "Query" } & {
  meToken?: Maybe<{ __typename?: "MeToken" } & MeTokenHoldingDetailsFragment>;
};

export type GetOwnersMeTokenQueryVariables = Exact<{
  owner: Scalars["String"];
}>;

export type GetOwnersMeTokenQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & MeTokenDetailsFragment>;
};

export type GetMeTokensOwnerQueryVariables = Exact<{
  meTokenAddress: Scalars["String"];
}>;

export type GetMeTokensOwnerQuery = { __typename?: "Query" } & {
  users: Array<{ __typename?: "User" } & Pick<User, "id">>;
};

export type GetHourlyMeTokenHistoryQueryVariables = Exact<{
  metoken: Scalars["ID"];
  limit: Scalars["Int"];
  startTime: Scalars["BigInt"];
}>;

export type GetHourlyMeTokenHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "HourlyCurrencyPriceCandle" } & HourlyCurrencyPriceCandlesDetailsFragment
  >;
  token?: Maybe<
    { __typename?: "MeToken" } & {
      latestState: { __typename?: "MeTokenState" } & Pick<
        MeTokenState,
        "id" | "currentRate" | "sellRate" | "tvl"
      >;
      after: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
      before: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
    }
  >;
};

export type GetDailyMeTokenHistoryQueryVariables = Exact<{
  metoken: Scalars["ID"];
  limit: Scalars["Int"];
  startTime: Scalars["BigInt"];
}>;

export type GetDailyMeTokenHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "DailyCurrencyPriceCandle" } & DailyCurrencyPriceCandlesDetailsFragment
  >;
  token?: Maybe<
    { __typename?: "MeToken" } & {
      latestState: { __typename?: "MeTokenState" } & Pick<
        MeTokenState,
        "id" | "currentRate" | "sellRate" | "tvl"
      >;
      after: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
      before: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
    }
  >;
};

export type GetHourlyPriorityMeTokensQueryVariables = Exact<{
  priorityOwners?: Maybe<Array<Scalars["String"]> | Scalars["String"]>;
  startTime: Scalars["BigInt"];
}>;

export type GetHourlyPriorityMeTokensQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & HourlyMeTokenDetailsFragment>;
};

export type GetHourlyPaginatedMeTokensQueryVariables = Exact<{
  first: Scalars["Int"];
  skip: Scalars["Int"];
  priorityOwners?: Maybe<Array<Scalars["String"]> | Scalars["String"]>;
  startTime: Scalars["BigInt"];
}>;

export type GetHourlyPaginatedMeTokensQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & HourlyMeTokenDetailsFragment>;
};

export type GetHourlyMeTokensQueryVariables = Exact<{
  limit: Scalars["Int"];
  startTime: Scalars["BigInt"];
}>;

export type GetHourlyMeTokensQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & HourlyMeTokenDetailsFragment>;
};

export type GetDailyMeTokensQueryVariables = Exact<{
  limit: Scalars["Int"];
  startTime: Scalars["BigInt"];
}>;

export type GetDailyMeTokensQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & HourlyMeTokenDetailsFragment>;
};

export type GetMeTokensWeeklyHistoryQueryVariables = Exact<{
  limit: Scalars["Int"];
  startTime: Scalars["BigInt"];
  users?: Maybe<Array<Scalars["String"]> | Scalars["String"]>;
}>;

export type GetMeTokensWeeklyHistoryQuery = { __typename?: "Query" } & {
  meTokens: Array<{ __typename?: "MeToken" } & MeTokenWeeklyDetailsFragment>;
};

export type GetHourlyPortfolioHistoryQueryVariables = Exact<{
  limit: Scalars["Int"];
  user: Scalars["ID"];
  startTime: Scalars["BigInt"];
}>;

export type GetHourlyPortfolioHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "HourlyCurrencyPriceCandle" } & HourlyCurrencyPriceCandlesDetailsFragment
  >;
  hubs: Array<{ __typename?: "Hub" } & HubDetailsFragment>;
  user?: Maybe<{ __typename?: "User" } & PortfolioHistoryDetailsFragment>;
};

export type GetDailyPortfolioHistoryQueryVariables = Exact<{
  limit: Scalars["Int"];
  user: Scalars["ID"];
  startTime: Scalars["BigInt"];
}>;

export type GetDailyPortfolioHistoryQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "DailyCurrencyPriceCandle" } & DailyCurrencyPriceCandlesDetailsFragment
  >;
  hubs: Array<{ __typename?: "Hub" } & HubDetailsFragment>;
  user?: Maybe<{ __typename?: "User" } & PortfolioHistoryDetailsFragment>;
};

export type GetHourlyProfileOverviewQueryVariables = Exact<{
  limit: Scalars["Int"];
  startTime?: Maybe<Scalars["BigInt"]>;
  user: Scalars["ID"];
  metoken?: Maybe<Scalars["String"]>;
}>;

export type GetHourlyProfileOverviewQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "HourlyCurrencyPriceCandle" } & HourlyCurrencyPriceCandlesDetailsFragment
  >;
  user?: Maybe<{ __typename?: "User" } & ProfileOverviewDetailsFragment>;
  before: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
  after: Array<{ __typename?: "HourlyMeTokenState" } & HourlyTokenHistoryDetailsFragment>;
};

export type GetDailyProfileOverviewQueryVariables = Exact<{
  limit: Scalars["Int"];
  startTime?: Maybe<Scalars["BigInt"]>;
  user: Scalars["ID"];
  metoken?: Maybe<Scalars["String"]>;
}>;

export type GetDailyProfileOverviewQuery = { __typename?: "Query" } & {
  currencyPriceCandles: Array<
    { __typename?: "DailyCurrencyPriceCandle" } & DailyCurrencyPriceCandlesDetailsFragment
  >;
  user?: Maybe<{ __typename?: "User" } & ProfileOverviewDetailsFragment>;
  before: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
  after: Array<{ __typename?: "DailyMeTokenState" } & DailyTokenHistoryDetailsFragment>;
};

export type GetTopHoldersQueryVariables = Exact<{
  limit: Scalars["Int"];
  metoken?: Maybe<Scalars["String"]>;
  onePercent: Scalars["BigDecimal"];
}>;

export type GetTopHoldersQuery = { __typename?: "Query" } & {
  holdings: Array<{ __typename?: "Holding" } & TopHolderDetailsFragment>;
};

export type GetTransactionsQueryVariables = Exact<{
  limit: Scalars["Int"];
  metoken?: Maybe<Scalars["String"]>;
}>;

export type GetTransactionsQuery = { __typename?: "Query" } & {
  tokenTransactions: Array<{ __typename?: "TokenTransaction" } & TransactionDetailsFragment>;
};

export type GetPaginatedTransactionsQueryVariables = Exact<{
  first: Scalars["Int"];
  skip: Scalars["Int"];
  metoken?: Maybe<Scalars["String"]>;
}>;

export type GetPaginatedTransactionsQuery = { __typename?: "Query" } & {
  tokenTransactions: Array<{ __typename?: "TokenTransaction" } & TransactionDetailsFragment>;
};

export const DailyCurrencyPriceCandlesDetailsFragmentDoc = gql`
  fragment DailyCurrencyPriceCandlesDetails on DailyCurrencyPriceCandle {
    id
    close
    to
  }
`;
export const HoldingStateDetailsFragmentDoc = gql`
  fragment HoldingStateDetails on Holding {
    id
    state {
      amount
    }
    firstState: stateHistory(
      first: 1
      where: { timestamp_lte: $weekStart }
      orderBy: timestamp
      orderDirection: desc
    ) {
      amount
    }
    token {
      id
      state {
        currentRate
        sellRate
      }
      before: hourlyStates(
        first: 1
        where: { end_lte: $weekStart }
        orderBy: end
        orderDirection: desc
      ) {
        end
        last {
          currentRate
        }
      }
      after: hourlyStates(where: { end_gt: $weekStart }, orderBy: end, orderDirection: desc) {
        end
        last {
          currentRate
        }
      }
    }
  }
`;
export const HourlyCurrencyPriceCandlesDetailsFragmentDoc = gql`
  fragment HourlyCurrencyPriceCandlesDetails on HourlyCurrencyPriceCandle {
    id
    close
    to
  }
`;
export const HubDetailsFragmentDoc = gql`
  fragment HubDetails on Hub {
    id
    active
    asset
    owner
    refundRatio
    updating
    vault
  }
`;
export const DailyTokenHistoryDetailsFragmentDoc = gql`
  fragment DailyTokenHistoryDetails on DailyMeTokenState {
    id
    start
    end
    first {
      currentRate
      id
      sellRate
      totalHolders
      tvl
    }
    last {
      currentRate
      id
      sellRate
      totalHolders
      tvl
    }
  }
`;
export const HourlyTokenHistoryDetailsFragmentDoc = gql`
  fragment HourlyTokenHistoryDetails on HourlyMeTokenState {
    id
    start
    end
    last {
      currentRate
      id
      sellRate
      totalHolders
      tvl
    }
  }
`;
export const HourlyMeTokenDetailsFragmentDoc = gql`
  fragment HourlyMeTokenDetails on MeToken {
    id
    after: hourlyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
      end
      last {
        tvl
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    createdAt
    owner {
      id
    }
    state {
      timestamp
      tvl
    }
    symbol
  }
`;
export const DailyMeTokenDetailsFragmentDoc = gql`
  fragment DailyMeTokenDetails on MeToken {
    id
    after: dailyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
      end
      last {
        tvl
      }
    }
    before: dailyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    createdAt
    owner {
      id
    }
    state {
      timestamp
      tvl
    }
    symbol
  }
`;
export const MeTokenDetailsFragmentDoc = gql`
  fragment MeTokenDetails on MeToken {
    id
    hub {
      id
    }
    name
    owner {
      id
    }
    state {
      balanceLocked
      balancePooled
      supply
      totalHolders
      tvl
    }
    symbol
  }
`;
export const MeTokenWeeklyDetailsFragmentDoc = gql`
  fragment MeTokenWeeklyDetails on MeToken {
    id
    after: hourlyStates(
      first: 1
      where: { end_gt: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    hub {
      id
    }
    name
    owner {
      id
    }
    state {
      balanceLocked
      balancePooled
      supply
      totalHolders
      tvl
    }
    symbol
  }
`;
export const LatestMeTokenStateDetailsFragmentDoc = gql`
  fragment LatestMeTokenStateDetails on MeToken {
    id
    state {
      currentRate
      sellRate
      tvl
    }
  }
`;
export const MeTokenHoldingDetailsFragmentDoc = gql`
  fragment MeTokenHoldingDetails on MeToken {
    id
    holdings(first: 1000) {
      amount
      user {
        id
      }
    }
    owner {
      holdings {
        amount
        token {
          owner {
            id
          }
          symbol
        }
      }
      totalHoldings
    }
    state {
      currentRate
      supply
      totalHolders
    }
    symbol
    after: hourlyStates(where: { end_gte: $weekStart }, orderBy: end, orderDirection: desc) {
      end
      last {
        currentRate
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $weekStart }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        currentRate
      }
    }
  }
`;
export const ProfileOverviewDetailsFragmentDoc = gql`
  fragment ProfileOverviewDetails on User {
    id
    holdings {
      id
      state {
        amount
      }
      token {
        id
        owner {
          id
        }
        before: hourlyStates(
          first: 1
          where: { end_lte: $startTime }
          orderBy: end
          orderDirection: desc
        ) {
          end
        }
        after: hourlyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
          end
        }
        state {
          currentRate
          timestamp
          sellRate
          supply
          tvl
        }
      }
    }
    metoken {
      id
      state {
        timestamp
        totalHolders
        tvl
      }
    }
  }
`;
export const PortfolioHistoryDetailsFragmentDoc = gql`
  fragment PortfolioHistoryDetails on User {
    id
    holdings {
      id
      state {
        amount
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
      stateHistory(where: { timestamp_gt: $startTime }, orderBy: timestamp, orderDirection: desc) {
        amount
        timestamp
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
      startState: stateHistory(
        first: 1
        where: { timestamp_lte: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
    }
  }
`;
export const TransactionDetailsFragmentDoc = gql`
  fragment TransactionDetails on TokenTransaction {
    id
    type
    from
    to
    collateralAmount
    metokenAmount
    timestamp
  }
`;
export const TopHolderDetailsFragmentDoc = gql`
  fragment TopHolderDetails on Holding {
    id
    amount
    user {
      id
    }
  }
`;
export const UserHoldingStateHistoryDetailsFragmentDoc = gql`
  fragment UserHoldingStateHistoryDetails on User {
    id
    holdings(where: { id: $holdingId }) {
      id
      after: stateHistory(
        where: { timestamp_gt: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
      }
      before: stateHistory(
        first: 1
        where: { timestamp_lte: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
      }
    }
  }
`;
export const GetHourlyHoldingHistoryDocument = gql`
  query GetHourlyHoldingHistory(
    $limit: Int!
    $user: ID!
    $metoken: String!
    $startTime: BigInt!
    $holdingId: ID!
  ) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...UserHoldingStateHistoryDetails
    }
    after: hourlyMeTokenStates(
      first: $limit
      where: { metoken: $metoken, end_gte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
    before: hourlyMeTokenStates(
      first: 1
      where: { metoken: $metoken, end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
  }
  ${HourlyCurrencyPriceCandlesDetailsFragmentDoc}
  ${UserHoldingStateHistoryDetailsFragmentDoc}
  ${HourlyTokenHistoryDetailsFragmentDoc}
`;

// export function useGetHourlyHoldingHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetHourlyHoldingHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetHourlyHoldingHistoryQuery>({
//     query: GetHourlyHoldingHistoryDocument,
//     ...options,
//   });
// }

export const GetDailyHoldingHistoryDocument = gql`
  query GetDailyHoldingHistory(
    $limit: Int!
    $user: ID!
    $metoken: String!
    $startTime: BigInt!
    $holdingId: ID!
  ) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...UserHoldingStateHistoryDetails
    }
    after: dailyMeTokenStates(
      first: $limit
      where: { metoken: $metoken, end_gte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
    before: dailyMeTokenStates(
      first: 1
      where: { metoken: $metoken, end_lt: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
  }
  ${DailyCurrencyPriceCandlesDetailsFragmentDoc}
  ${UserHoldingStateHistoryDetailsFragmentDoc}
  ${DailyTokenHistoryDetailsFragmentDoc}
`;

// export function useGetDailyHoldingHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetDailyHoldingHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetDailyHoldingHistoryQuery>({
//     query: GetDailyHoldingHistoryDocument,
//     ...options,
//   });
// }
export const GetHoldingStateDocument = gql`
  query GetHoldingState($limit: Int!, $id: ID!, $metoken: ID!, $weekStart: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $weekStart }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    holding(id: $id) {
      ...HoldingStateDetails
    }
    meToken(id: $metoken) {
      ...MeTokenHoldingDetails
    }
  }
  ${HourlyCurrencyPriceCandlesDetailsFragmentDoc}
  ${HoldingStateDetailsFragmentDoc}
  ${MeTokenHoldingDetailsFragmentDoc}
`;

// export function useGetHoldingStateQuery(
//   options: Omit<Urql.UseQueryArgs<GetHoldingStateQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetHoldingStateQuery>({ query: GetHoldingStateDocument, ...options });
// }
export const GetMeTokenHoldersDocument = gql`
  query GetMeTokenHolders($limit: Int!, $meTokenAddress: ID!, $weekStart: BigInt!) {
    meToken(id: $meTokenAddress) {
      ...MeTokenHoldingDetails
    }
  }
  ${MeTokenHoldingDetailsFragmentDoc}
`;

// export function useGetMeTokenHoldersQuery(
//   options: Omit<Urql.UseQueryArgs<GetMeTokenHoldersQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetMeTokenHoldersQuery>({ query: GetMeTokenHoldersDocument, ...options });
// }

export const GetOwnersMeTokenDocument = gql`
  query GetOwnersMeToken($owner: String!) {
    meTokens(first: 1, where: { owner: $owner }) {
      ...MeTokenDetails
    }
  }
  ${MeTokenDetailsFragmentDoc}
`;

// export function useGetOwnersMeTokenQuery(
//   options: Omit<Urql.UseQueryArgs<GetOwnersMeTokenQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetOwnersMeTokenQuery>({ query: GetOwnersMeTokenDocument, ...options });
// }

export const GetMeTokensOwnerDocument = gql`
  query GetMeTokensOwner($meTokenAddress: String!) {
    users(first: 1, where: { metoken: $meTokenAddress }) {
      id
    }
  }
`;

// export function useGetMeTokensOwnerQuery(
//   options: Omit<Urql.UseQueryArgs<GetMeTokensOwnerQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetMeTokensOwnerQuery>({ query: GetMeTokensOwnerDocument, ...options });
// }

export const GetHourlyMeTokenHistoryDocument = gql`
  query GetHourlyMeTokenHistory($metoken: ID!, $limit: Int!, $startTime: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    token: meToken(id: $metoken) {
      latestState: state {
        id
        currentRate
        sellRate
        tvl
      }
      after: hourlyStates(
        first: $limit
        where: { end_gte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...HourlyTokenHistoryDetails
      }
      before: hourlyStates(
        first: 1
        where: { end_lte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...HourlyTokenHistoryDetails
      }
    }
  }
  ${HourlyCurrencyPriceCandlesDetailsFragmentDoc}
  ${HourlyTokenHistoryDetailsFragmentDoc}
`;

// export function useGetHourlyMeTokenHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetHourlyMeTokenHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetHourlyMeTokenHistoryQuery>({
//     query: GetHourlyMeTokenHistoryDocument,
//     ...options,
//   });
// }

export const GetDailyMeTokenHistoryDocument = gql`
  query GetDailyMeTokenHistory($metoken: ID!, $limit: Int!, $startTime: BigInt!) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    token: meToken(id: $metoken) {
      latestState: state {
        id
        currentRate
        sellRate
        tvl
      }
      after: dailyStates(
        first: $limit
        where: { end_gte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...DailyTokenHistoryDetails
      }
      before: dailyStates(
        first: 1
        where: { end_lte: $startTime }
        orderBy: end
        orderDirection: desc
      ) {
        ...DailyTokenHistoryDetails
      }
    }
  }
  ${DailyCurrencyPriceCandlesDetailsFragmentDoc}
  ${DailyTokenHistoryDetailsFragmentDoc}
`;

// export function useGetDailyMeTokenHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetDailyMeTokenHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetDailyMeTokenHistoryQuery>({
//     query: GetDailyMeTokenHistoryDocument,
//     ...options,
//   });
// }

export const GetHourlyPriorityMeTokensDocument = gql`
  query GetHourlyPriorityMeTokens($priorityOwners: [String!], $startTime: BigInt!) {
    meTokens(where: { owner_in: $priorityOwners }) {
      ...HourlyMeTokenDetails
    }
  }
  ${HourlyMeTokenDetailsFragmentDoc}
`;

export function useGetHourlyPriorityMeTokensQuery(
  options: Omit<Urql.UseQueryArgs<GetHourlyPriorityMeTokensQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetHourlyPriorityMeTokensQuery>({
    query: GetHourlyPriorityMeTokensDocument,
    ...options,
  });
}
export const GetHourlyPaginatedMeTokensDocument = gql`
  query GetHourlyPaginatedMeTokens(
    $first: Int!
    $skip: Int!
    $priorityOwners: [String!]
    $startTime: BigInt!
  ) {
    meTokens(first: $first, skip: $skip, where: { owner_not_in: $priorityOwners }) {
      ...HourlyMeTokenDetails
    }
  }
  ${HourlyMeTokenDetailsFragmentDoc}
`;

export function useGetHourlyPaginatedMeTokensQuery(
  options: Omit<Urql.UseQueryArgs<GetHourlyPaginatedMeTokensQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetHourlyPaginatedMeTokensQuery>({
    query: GetHourlyPaginatedMeTokensDocument,
    ...options,
  });
}
export const GetHourlyMeTokensDocument = gql`
  query GetHourlyMeTokens($limit: Int!, $startTime: BigInt!) {
    meTokens(first: $limit) {
      ...HourlyMeTokenDetails
    }
  }
  ${HourlyMeTokenDetailsFragmentDoc}
`;

// export function useGetHourlyMeTokensQuery(
//   options: Omit<Urql.UseQueryArgs<GetHourlyMeTokensQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetHourlyMeTokensQuery>({ query: GetHourlyMeTokensDocument, ...options });
// }
export const GetDailyMeTokensDocument = gql`
  query GetDailyMeTokens($limit: Int!, $startTime: BigInt!) {
    meTokens(first: $limit) {
      ...HourlyMeTokenDetails
    }
  }
  ${HourlyMeTokenDetailsFragmentDoc}
`;

// export function useGetDailyMeTokensQuery(
//   options: Omit<Urql.UseQueryArgs<GetDailyMeTokensQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetDailyMeTokensQuery>({ query: GetDailyMeTokensDocument, ...options });
// }
export const GetMeTokensWeeklyHistoryDocument = gql`
  query GetMeTokensWeeklyHistory($limit: Int!, $startTime: BigInt!, $users: [String!]) {
    meTokens(first: $limit, where: { owner_in: $users }) {
      ...MeTokenWeeklyDetails
    }
  }
  ${MeTokenWeeklyDetailsFragmentDoc}
`;

export function useGetMeTokensWeeklyHistoryQuery(
  options: Omit<Urql.UseQueryArgs<GetMeTokensWeeklyHistoryQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetMeTokensWeeklyHistoryQuery>({
    query: GetMeTokensWeeklyHistoryDocument,
    ...options,
  });
}
export const GetHourlyPortfolioHistoryDocument = gql`
  query GetHourlyPortfolioHistory($limit: Int!, $user: ID!, $startTime: BigInt!) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    hubs(first: 1) {
      ...HubDetails
    }
    user(id: $user) {
      ...PortfolioHistoryDetails
    }
  }
  ${HourlyCurrencyPriceCandlesDetailsFragmentDoc}
  ${HubDetailsFragmentDoc}
  ${PortfolioHistoryDetailsFragmentDoc}
`;

// export function useGetHourlyPortfolioHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetHourlyPortfolioHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetHourlyPortfolioHistoryQuery>({
//     query: GetHourlyPortfolioHistoryDocument,
//     ...options,
//   });
// }
export const GetDailyPortfolioHistoryDocument = gql`
  query GetDailyPortfolioHistory($limit: Int!, $user: ID!, $startTime: BigInt!) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    hubs(first: 1) {
      ...HubDetails
    }
    user(id: $user) {
      ...PortfolioHistoryDetails
    }
  }
  ${DailyCurrencyPriceCandlesDetailsFragmentDoc}
  ${HubDetailsFragmentDoc}
  ${PortfolioHistoryDetailsFragmentDoc}
`;

// export function useGetDailyPortfolioHistoryQuery(
//   options: Omit<Urql.UseQueryArgs<GetDailyPortfolioHistoryQueryVariables>, "query"> = {},
// ) {
//   return Urql.useQuery<GetDailyPortfolioHistoryQuery>({
//     query: GetDailyPortfolioHistoryDocument,
//     ...options,
//   });
// }
export const GetHourlyProfileOverviewDocument = gql`
  query GetHourlyProfileOverview($limit: Int!, $startTime: BigInt, $user: ID!, $metoken: String) {
    currencyPriceCandles: hourlyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...HourlyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...ProfileOverviewDetails
    }
    before: hourlyMeTokenStates(
      first: $limit
      where: { end_lte: $startTime, metoken: $metoken }
      orderBy: end
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
    after: hourlyMeTokenStates(
      first: $limit
      where: { start_gte: $startTime, metoken: $metoken }
      orderBy: start
      orderDirection: desc
    ) {
      ...HourlyTokenHistoryDetails
    }
  }
  ${HourlyCurrencyPriceCandlesDetailsFragmentDoc}
  ${ProfileOverviewDetailsFragmentDoc}
  ${HourlyTokenHistoryDetailsFragmentDoc}
`;

export function useGetHourlyProfileOverviewQuery(
  options: Omit<Urql.UseQueryArgs<GetHourlyProfileOverviewQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetHourlyProfileOverviewQuery>({
    query: GetHourlyProfileOverviewDocument,
    ...options,
  });
}
export const GetDailyProfileOverviewDocument = gql`
  query GetDailyProfileOverview($limit: Int!, $startTime: BigInt, $user: ID!, $metoken: String) {
    currencyPriceCandles: dailyCurrencyPriceCandles(
      first: $limit
      where: { currency: "USD", to_gte: $startTime }
      orderBy: to
      orderDirection: desc
    ) {
      ...DailyCurrencyPriceCandlesDetails
    }
    user(id: $user) {
      ...ProfileOverviewDetails
    }
    before: dailyMeTokenStates(
      first: $limit
      where: { end_lte: $startTime, metoken: $metoken }
      orderBy: end
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
    after: dailyMeTokenStates(
      first: $limit
      where: { start_gte: $startTime, metoken: $metoken }
      orderBy: start
      orderDirection: desc
    ) {
      ...DailyTokenHistoryDetails
    }
  }
  ${DailyCurrencyPriceCandlesDetailsFragmentDoc}
  ${ProfileOverviewDetailsFragmentDoc}
  ${DailyTokenHistoryDetailsFragmentDoc}
`;

export function useGetDailyProfileOverviewQuery(
  options: Omit<Urql.UseQueryArgs<GetDailyProfileOverviewQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetDailyProfileOverviewQuery>({
    query: GetDailyProfileOverviewDocument,
    ...options,
  });
}
export const GetTopHoldersDocument = gql`
  query GetTopHolders($limit: Int!, $metoken: String, $onePercent: BigDecimal!) {
    holdings(
      first: $limit
      where: { token: $metoken, amount_gte: $onePercent }
      orderBy: amount
      orderDirection: desc
    ) {
      ...TopHolderDetails
    }
  }
  ${TopHolderDetailsFragmentDoc}
`;

export function useGetTopHoldersQuery(
  options: Omit<Urql.UseQueryArgs<GetTopHoldersQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetTopHoldersQuery>({ query: GetTopHoldersDocument, ...options });
}
export const GetTransactionsDocument = gql`
  query GetTransactions($limit: Int!, $metoken: String) {
    tokenTransactions(
      first: $limit
      where: { metoken: $metoken }
      orderBy: timestamp
      orderDirection: desc
    ) {
      ...TransactionDetails
    }
  }
  ${TransactionDetailsFragmentDoc}
`;

export function useGetTransactionsQuery(
  options: Omit<Urql.UseQueryArgs<GetTransactionsQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetTransactionsQuery>({ query: GetTransactionsDocument, ...options });
}
export const GetPaginatedTransactionsDocument = gql`
  query GetPaginatedTransactions($first: Int!, $skip: Int!, $metoken: String) {
    tokenTransactions(
      first: $first
      skip: $skip
      where: { metoken: $metoken }
      orderBy: timestamp
      orderDirection: desc
    ) {
      ...TransactionDetails
    }
  }
  ${TransactionDetailsFragmentDoc}
`;

export function useGetPaginatedTransactionsQuery(
  options: Omit<Urql.UseQueryArgs<GetPaginatedTransactionsQueryVariables>, "query"> = {},
) {
  return Urql.useQuery<GetPaginatedTransactionsQuery>({
    query: GetPaginatedTransactionsDocument,
    ...options,
  });
}
