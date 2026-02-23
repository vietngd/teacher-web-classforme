import {getExchangePackage} from "@mfc/helpers/api/exchangePoints";
import {ExchangePackageParams} from "@mfc/helpers/interfaces/exchangePoint";

export const useGetExchangePackage = () => {
  async function request(
    params: ExchangePackageParams,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await getExchangePackage(params);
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