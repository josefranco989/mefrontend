import { IColumn } from "components/Table/components/types";

export const PORTFOLIO_COLUMNS: IColumn[] = [
  {
    cta: true,
    field: "user",
    heading: "User",
    image: "image",
    headerStyle: {
      paddingLeft: "8px",
      textAlign: "left",
      width: "30%",
    },
  },
  {
    field: "amount",
    heading: "meTokens",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "spendable",
    heading: "Spendable",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  {
    field: "sellable",
    heading: "Sellable",
    headerStyle: {
      textAlign: "left",
      width: "15%",
    },
  },
  // TODO Removing discount for now, will be reverted after discount calculations are corrected.
  // {
  //   field: 'discount',
  //   heading: 'Discount',
  //   headerStyle: {
  //     textAlign: 'left',
  //     width: '15%',
  //   },
  // },
  {
    field: "actions",
    heading: "",
    headerStyle: {
      width: "5%",
    },
    style: {
      textAlign: "right",
    },
  },
];
