import axios from "axios";
import { getGroupsChat, getGroupsSupportChat } from '@mfc/helpers/api/chat'
import { CHAT_TYPE } from '@mfc/helpers/constants/constants'

export const useGetGroups = () => {
  async function request(
    params: any,
    cancelToken: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      if (typeof cancelToken != typeof undefined) {
        cancelToken.cancel("request canceled");
      }
      cancelToken = axios.CancelToken.source();
      let res: any = null
      if (params.type === CHAT_TYPE.SUPPORT) {
        res = await getGroupsSupportChat(params, {
          cancelToken: cancelToken.token,
        })
      } else {
        res = await getGroupsChat(params, {
          cancelToken: cancelToken.token,
        })
      }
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