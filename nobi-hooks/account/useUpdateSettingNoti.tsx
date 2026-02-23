import {updateSettingsNoti} from "@mfc/helpers/api/account";
import {useAppDispatch} from "@mfc/redux/hooks";
import {setToast} from "@mfc/redux/slices/common";
import {DataSettingsNotiProps} from "@mfc/helpers/interfaces/acoount";

export const useUpdateSettingNoti = () => {
  const dispatch = useAppDispatch();

  async function request(
    requestBody: DataSettingsNotiProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await updateSettingsNoti({
        ...requestBody
      });
      if (res.data?.code == "success") {
        onSuccess();
      }
      dispatch(
        setToast({
          message: "Lưu thành công",
          type: "success",
          show: true,
          duration: 5000
        })
      )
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