import {getSettingsNoti} from "@mfc/helpers/api/account";
import axios from "axios";

export const useGetSettingNoti = () => {
  let cancelToken: any;

  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      if (typeof cancelToken != typeof undefined) {
        cancelToken.cancel("request canceled");
      }
      cancelToken = axios.CancelToken.source();
      const res: any = await getSettingsNoti({
        cancelToken: cancelToken.token,
      });
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError();
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}