export type TransactionType = "BUY" | "SELL" | "SPEND";

export interface ITransaction {
  to: string;
  from: string;
  hash: string;
  chainId: number;
  status: string;
  type: TransactionType;
}

export type IAddTransactionArgs = Omit<ITransaction, "status" | "chainId">;

export type ICompleteTransactionArgs = Pick<ITransaction, "hash">;
