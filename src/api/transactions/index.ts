import { axiosClient } from "api";
import { IAddTransactionArgs, ICompleteTransactionArgs, ITransaction } from "./types";

const CHAIN_ID = process.env.NEXT_PUBLIC_CHAIN_ID;

/**
 * Will throw bad request exception with error message if CHAIN_ID is undefined.
 * @param args
 * @returns Promise<ITransaction>
 */
export const createTransaction = async (args: IAddTransactionArgs) => {
  const payload = {
    ...args,
    chainId: CHAIN_ID,
  };
  const response = await axiosClient.post<ITransaction>("/transactions/create", payload);
  return response.data;
};

export const completeTransaction = async (args: ICompleteTransactionArgs) => {
  const payload = {
    ...args,
    chainId: CHAIN_ID,
  };
  const response = await axiosClient.post<ITransaction>("/transactions/complete", payload);
  return response.data;
};

export const createBuyTransaction = async (input: Omit<IAddTransactionArgs, "type">) => {
  const payload: IAddTransactionArgs = {
    ...input,
    type: "BUY",
  };
  return await createTransaction(payload);
};

export const createSellTransaction = async (input: Omit<IAddTransactionArgs, "type">) => {
  const payload: IAddTransactionArgs = {
    ...input,
    type: "SELL",
  };
  return await createTransaction(payload);
};

export const createSpendTransaction = async (input: Omit<IAddTransactionArgs, "type">) => {
  const payload: IAddTransactionArgs = {
    ...input,
    type: "SPEND",
  };
  return await createTransaction(payload);
};
