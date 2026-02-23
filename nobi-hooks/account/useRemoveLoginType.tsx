import {removeLoginTypeAccount} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {RemoveLoginTypeAccountProps} from "@mfc/helpers/interfaces/acoount";

export const useRemoveLoginType = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: RemoveLoginTypeAccountProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await removeLoginTypeAccount({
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