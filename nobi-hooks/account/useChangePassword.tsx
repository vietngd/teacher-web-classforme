import {changePasswordAccount} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {ChangePasswordAccountProps} from "@mfc/helpers/interfaces/acoount";


export const useSendOTP = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: ChangePasswordAccountProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);

      const res: any = await changePasswordAccount({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess(res.data?.data || {});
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

export const useChangePassword = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: ChangePasswordAccountProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);

      const res: any = await changePasswordAccount({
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