import axios from "axios";
import { getHistoryMessageForwardGroup, getMemberOnlineStatus } from "@mfc/helpers/api/chat";

export const useGetMemberOnlineStatus = () => {
  async function request(
    requestBody: Array<string>,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getMemberOnlineStatus(requestBody);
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