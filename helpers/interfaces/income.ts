export interface BalanceParams {
  currency: string;
}
export interface BalanceData {
  "items": {
    "VND": {
      "currency": string;
      "currentBalance": number;
      "availableBalance": number;
    }
  }
}
export interface TransactionsData {
  total: number;
  items: Array<TransactionItem>;
  totalTransactionAmount: number;
}

export interface TransactionItem {
  currency: string,
  message: string,
  amount: number,
  executedAt: string,
  status: string
}
export interface TransactionsParams {
  currency: string;
  fromDate?: string;
  toDate?: string;
  status: string;
  sortBy: string;
  sort: string;
  page: number;
  size: number;
  term?: string;
  type?: string;
}