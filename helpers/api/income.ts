import { BalanceParams, TransactionsParams } from "../interfaces/income";
import api from "./api";

export const getBalance = (params: BalanceParams) => {
  return api({
    url: `/accounts/v1/assets/balance`,
    method: "get",
    params: { ...params },
  });
};
export const getTransactions = (params: TransactionsParams) => {
  return api({
    url: `/accounts/v1/assets/transactions`,
    method: "get",
    params: { ...params },

  });
};