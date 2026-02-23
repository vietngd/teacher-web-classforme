import axios from "axios";
import { getCountMessageGroupUnread, getHistoryMessageBackwardGroup } from "@mfc/helpers/api/chat";

export const useGetCountGroupUnread = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getCountMessageGroupUnread();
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