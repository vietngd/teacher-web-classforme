import { getGiftsRecords } from "@mfc/helpers/api/exchangePoints";
import {
  GiftRecordParams,
  TransactionsData,
} from "@mfc/helpers/interfaces/exchangePoint";

export const useGetGiftRecord = () => {
  async function request(
    params: GiftRecordParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getGiftsRecords(params);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
