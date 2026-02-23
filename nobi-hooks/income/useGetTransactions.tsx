import { getTransactions} from "@mfc/helpers/api/income";
import {TransactionsData, TransactionsParams} from "@mfc/helpers/interfaces/income";

export const useGetTransactions = () => {
  async function request(
    params: TransactionsParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await getTransactions(params);
      if (res.data) {
        onSuccess(res?.data?.data as TransactionsData);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false)
    }
  }

  return [
    request,
  ];
}