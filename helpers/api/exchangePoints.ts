import api from "./api";
import {BalanceParams, ConfirmExchangePointsParam, ExchangePackageParams, GiftRecordParams, TransactionsParams} from "@mfc/helpers/interfaces/exchangePoint";

export const getExchangePackage = (params: ExchangePackageParams) => {
  return api({
    url: `/accounts/v1/assets/exchange-package`,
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

export const getGiftsRecords = (params: GiftRecordParams) => {
  return api({
    url: `/accounts/v1/gifts/mission-records`,
    method: "get",
    params: { ...params },

  });
};

export const getBalance = (params: BalanceParams) => {
  return api({
    url: `/accounts/v1/assets/balance`,
    method: "get",
    params: { ...params },
  });
};

export const postConfirmExchangePoints= (data: ConfirmExchangePointsParam) =>{
  return api({
    url:`/accounts/v1/assets/exchange-assets`,
    method:"post",
    data: {...data}
  })
}


