import {createGroup} from "@mfc/helpers/api/chat";
import {isEmpty} from "@mfc/helpers/utils/common";
import {useGetGroupDetail} from "@mfc/nobi-hooks/chat/useGetGroupDetail";
import {GROUP_TYPES} from "@mfc/helpers/constants/constants";
import {createSnackBar} from "@mfc/helpers/utils/snackbar";

export const useCreateGroup = () => {
  const [requestGetGroupDetail] = useGetGroupDetail();

  async function request(
    uai: string,
    content: any,
  ) {
    try {
      const response: any = await createGroup({
        uai: uai,
        app: "cfm",
        welcomeMsg: content
      });
      if (!isEmpty(response?.data?.data)) {
        return requestGetGroupDetail(response?.data?.data?.id);
      }
      return null;
    } catch (error: any) {
      createSnackBar({ message: error?.data?.message });
      return null;
    }
  }

  return [
    request,
  ];
}