import {getBalance} from "@mfc/helpers/api/income";
import {BalanceParams} from "@mfc/helpers/interfaces/income";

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