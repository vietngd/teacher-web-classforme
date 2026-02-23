import {getGroupDetail} from "@mfc/helpers/api/chat";
import {isEmpty} from "@mfc/helpers/utils/common";

export const useGetGroupDetail = () => {
  async function request(
    id: number,
  ) {
    try {
      const response: any = await getGroupDetail({
        id,
      });
      if (!isEmpty(response?.data?.data)) {
        return response?.data?.data;
      }
      return null;
    } catch (error: any) {
      console.error(error?.data?.message);
      return null;
    }
  }

  return [
    request,
  ];
}