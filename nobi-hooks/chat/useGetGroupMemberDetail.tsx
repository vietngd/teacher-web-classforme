import {getGroupMemberDetail} from "@mfc/helpers/api/chat";
import {isEmpty} from "@mfc/helpers/utils/common";
export const useGetGroupMemberDetail = () => {
  async function request(
    groupId: number,
  ) {
    try {
      const response: any = await getGroupMemberDetail({
        groupId,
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