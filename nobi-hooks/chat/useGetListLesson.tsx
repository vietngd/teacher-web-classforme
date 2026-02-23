import {getListLession} from "@mfc/helpers/api/chat";

export const useGetListLesson = () => {
  async function request(
    refId: number,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const response: any = await getListLession({refId});
      if (response.data && response?.data?.data) {
        onSuccess(response?.data?.data);
      }
    } catch (error: any) {
      onError(error);
    } finally {
    }
  }

  return [
    request,
  ];
}