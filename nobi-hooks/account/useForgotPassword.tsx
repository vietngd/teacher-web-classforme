import {otpAuthenForgotPassword, sendOtpForgotPassword, setPassword} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {OtpAuthenForgotPasswordProps, SendOtpForgotPasswordProps, SetPasswordProps} from "@mfc/helpers/interfaces/acoount";


export const useSendOtpForgotPassword = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: SendOtpForgotPasswordProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);

      const res: any = await sendOtpForgotPassword({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess(res.data?.data);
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

export const useOtpAuthenForgotPassword = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: OtpAuthenForgotPasswordProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);

      const res: any = await otpAuthenForgotPassword({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess();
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


export const useSetPassword = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: SetPasswordProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);

      const res: any = await setPassword({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess();
        dispatch(
          setToast({
            message: "Thay đổi thành công",
            type: "success",
            show: true,
            duration: 5000
          })
        )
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