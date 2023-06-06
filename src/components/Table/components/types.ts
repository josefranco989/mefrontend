import { CSSProperties } from "react";
import { SetStateAction } from "react";

export interface ITable {
  columns: IColumn[];
  pageSize?: number;
  rows: IRow[];
  setTimeframe?: React.Dispatch<SetStateAction<string>>;
  timeframe?: string;
  timeframes?: string[];
}

export interface IRow {
  // id: string;
  [key: string]: any;
}

// TODO: Clear out fields not being used after redesigns have concluded
export interface IColumn {
  field: // New fields
  | "actions"
    | "amount"
    | "metoken"
    | "percentage"
    | "sellable"
    | "spendable"
    | "user"
    | "tags"
    | "tvl"
    | "transaction"
    | "value"
    // Old fields
    | "actions"
    | "account"
    | "activity"
    | "button"
    | "token"
    | "metoken interaction"
    | "time"
    | "marketcap"
    | "top fans"
    | "holdings"
    | "balance"
    | "discount"
    | "chart"
    | "rank"
    | "total staked"
    | "staked"
    | "unstaked"
    | "your stake"
    | "apy"
    | "rewards"
    | "ended"
    | "number"
    | "proposal"
    | "authors"
    | "start date"
    | "end date"
    | "quorum"
    | "your vote"
    | "results"
    | "weight"
    | "name";
  avatarGroup?: boolean;
  cta?: boolean;
  heading: string;
  image?: string;
  chart?: boolean;
  headerStyle?: CSSProperties;
  style?: CSSProperties;
  timeframe?: boolean;
}

export interface IRowContent {
  column: IColumn;
  row: IRow;
  showActions?: boolean;
}

export interface ITableRow {
  columns: IColumn[];
  row: IRow;
}
