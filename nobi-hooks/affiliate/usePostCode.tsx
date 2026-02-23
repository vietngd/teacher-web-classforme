import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import {postCode} from "@mfc/helpers/api/affiliate";

export const usePostCode = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: string,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      setLoading(true);
      const res: any = await postCode(requestBody);
      if (res.data?.code == "success") {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      onError();
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
