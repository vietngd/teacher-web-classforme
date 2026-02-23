import {getBalance, getExchangePackage} from "@mfc/helpers/api/exchangePoints";
import {BalanceParams, ExchangePackageParams} from "@mfc/helpers/interfaces/exchangePoint";

export const useGetBalance = () => {
  async function request(
    params: BalanceParams,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await getBalance(params);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
    }
  }

  return [
    request,
  ];
}