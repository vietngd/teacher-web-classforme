import axios from "axios";
import { getCountMessageGroupUnread, getHistoryMessageBackwardGroup, updateCountMessageGroupRead } from "@mfc/helpers/api/chat";

export const useUpdateCountGroupRead = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await updateCountMessageGroupRead();
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}