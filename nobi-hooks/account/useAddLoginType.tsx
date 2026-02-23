import {addLoginTypeAccount} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {AddLoginTypeAccountProps} from "@mfc/helpers/interfaces/acoount";

export const useAddLoginType = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: AddLoginTypeAccountProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await addLoginTypeAccount({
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