import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {DataRegisterProps} from "@mfc/helpers/interfaces/acoount";
import {requestIdentify} from "@mfc/helpers/api/account";


export const useRequestOTP = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: DataRegisterProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await requestIdentify({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess(res?.data?.data);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
          duration: 5000
        })
      )
      onError();
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}