import {resendOtp} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {DataResendOtpProps} from "@mfc/helpers/interfaces/acoount";


export const useResendOTP = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: DataResendOtpProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await resendOtp({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess(res.data);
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