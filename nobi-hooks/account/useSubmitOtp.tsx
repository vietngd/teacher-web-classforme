import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {userUpdatePhoneProds} from "@mfc/helpers/interfaces/acoount";
import {profileIdentity} from "@mfc/helpers/api/account";

export const useSubmitOTP = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: userUpdatePhoneProds,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await profileIdentity({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess(res?.data);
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