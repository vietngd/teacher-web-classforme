import axios from "axios";
import { getHistoryMessageBackwardGroup } from "@mfc/helpers/api/chat";

export const useGetHistoryMessageBackwardGroup = () => {
  async function request(
    groupId: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
    firstId?: number,
  ) {
    try {
      const res: any = await getHistoryMessageBackwardGroup(groupId, firstId);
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