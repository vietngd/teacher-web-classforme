export interface ExchangePackageParams {
  currency: string;
}

export interface ExchangePackageData {
  total: number;
  items: Array<ExchangeItem>;
}

export interface ExchangeItem {
  fromCurrency: string;
  toCurrency: string;
  changeFromAmount: number;
  changeToAmount: number;
  signature: string;
  id: number;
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

export interface GiftRecordParams {
  giftType: string;
  fromDate?: string;
  toDate?: string;
  sortBy: string;
  sort: string;
  page: number;
  size: number;
  status?: string;
  term?: string;
  type?: string;
}

export interface GiftRecordData {
  total: number;
  items: Array<GiftRecordItem>;
}

export interface GiftRecordItem {
  completedAt: string;
  giftAmount: string;
  giftType: number;
  title: string;
  id: number;
}

export interface BalanceParams {
  currency: string;
}

export interface BalanceData {
  "items": {
    "CCXU": {
      "currency": string;
      "currentBalance": number;
      "availableBalance": number;
    }
  }
}
export interface ConfirmExchangePointsParam{
  fromCurrency:string ,
  toCurrency:string,
  changeFromAmount:number,
  changeToAmount:number,
  signature:string,
  exchangeBy:string
}