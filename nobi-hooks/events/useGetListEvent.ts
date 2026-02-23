import { getListEvent } from "@mfc/helpers/api/calendar";

export const useGetListEvent = () => {
  async function request(
    params: { from: string; to: string; category?: string },
    seLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getListEvent(params);
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
      seLoading(false);
    }
  }

  return [request];
};
