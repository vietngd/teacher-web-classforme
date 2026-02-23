import axios from "axios";
import { getHistoryMessageForwardGroup } from "@mfc/helpers/api/chat";

export const useGetHistoryMessageForwardGroup = () => {
  async function request(
    groupId: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
    firstId?: number,
  ) {
    try {
      const res: any = await getHistoryMessageForwardGroup(groupId, firstId);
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