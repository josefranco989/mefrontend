import { IColumn } from "components/Table/components/types";

// export const MARKET_CAP_FILTER = ({
//   date,
//   marketcap,
//   tvl,
// }: {
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   date: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   marketcap: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   tvl: any;
// }): {
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   date: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   marketcap: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   tvl: any;
// } => ({
//   date,
//   marketcap,
//   tvl,
// });

// export const TOKEN_PRICE_FILTER = ({
//   buyRate,
//   date,
//   sellRate,
//   spendRate,
// }: {
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   buyRate: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   date: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   sellRate: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   spendRate: any;
// }): {
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   buyRate: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   date: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   sellRate: any;
//   // TODO: Add type
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   spendRate: any;
// } => ({ buyRate, date, sellRate, spendRate });

export const ACTIVITY_COLUMNS: IColumn[] = [
  {
    field: "account",
    cta: true,
    heading: "User",
    image: "image",
    headerStyle: {
      paddingLeft: "18px",
      textAlign: "left",
      width: "25%",
    },
  },
  {
    field: "activity",
    heading: "Activity",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "amount",
    heading: "Amount",
    headerStyle: {
      textAlign: "left",
      width: "30%",
    },
  },
  {
    field: "time",
    heading: "Time",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "actions",
    heading: "",
    headerStyle: {
      textAlign: "left",
      width: "5%",
    },
  },
];

export const HOLDER_COLUMNS: IColumn[] = [
  {
    field: "account",
    cta: true,
    heading: "User",
    image: "image",
    headerStyle: {
      paddingLeft: "18px",
      textAlign: "left",
      width: "35%",
    },
  },
  {
    field: "amount",
    heading: "Tokens",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "percentage",
    heading: "Percentage",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "value",
    heading: "Value",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "actions",
    heading: "",
    headerStyle: {
      textAlign: "left",
      width: "20%",
    },
  },
];

export const TABLE_FILTERS = [
  {
    label: "All",
    value: "",
  },
  {
    label: "Buy",
    value: "Bought",
  },
  {
    label: "Sell",
    value: "Sold",
  },
  {
    label: "Spend",
    value: "Spent",
  },
];

export const TIMEFRAMES = ["24HR", "1W", "1M", "1Y", "ALL"];
