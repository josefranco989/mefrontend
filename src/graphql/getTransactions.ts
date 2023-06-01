import gql from "fake-tag";
import {
  GetTransactionsQuery,
  GetTransactionsQueryVariables,
  TransactionDetailsFragment,
} from "graphql/autogen/types";
import { CLIENTS } from "graphql/client";
import { TransactionDetails } from "graphql/fragments";
import { TokenTransaction } from "web3/types";

import { parseTransaction } from "./utils";

const transactionQuery = gql`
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
  ${TransactionDetails}
`;

const paginatedTransactionQuery = gql`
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
  ${TransactionDetails}
`;

export const getTransactions = async (
  chainId: number,
  limit = 1000,
  metoken: string,
): Promise<TokenTransaction[]> => {
  metoken = metoken.toLowerCase();
  const { data, error } = await CLIENTS[chainId]
    .query<GetTransactionsQuery, GetTransactionsQueryVariables>(transactionQuery, {
      limit,
      metoken,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return [];
  }

  const transactions = data.tokenTransactions.map((transaction: TransactionDetailsFragment) =>
    parseTransaction(transaction),
  );
  return transactions;
};

export const getPaginatedTransactions = async (
  chainId: number,
  first: number,
  skip: number,
  metoken: string,
): Promise<TokenTransaction[]> => {
  metoken = metoken.toLowerCase();
  const { data, error } = await CLIENTS[chainId]
    .query(paginatedTransactionQuery, {
      first,
      skip,
      metoken,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return [];
  }

  const transactions = data.tokenTransactions.map((transaction: TransactionDetailsFragment) =>
    parseTransaction(transaction),
  );
  return transactions;
};
