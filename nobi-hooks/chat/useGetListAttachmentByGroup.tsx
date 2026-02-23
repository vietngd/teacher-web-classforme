import axios from "axios";
import { getListAttachmentByGroup } from "@mfc/helpers/api/chat";
import { AttachmentByGroupProps } from "@mfc/helpers/interfaces/chat";

export const useGetListAttachmentByGroup = () => {
  async function request(
    params: AttachmentByGroupProps,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getListAttachmentByGroup(params);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}