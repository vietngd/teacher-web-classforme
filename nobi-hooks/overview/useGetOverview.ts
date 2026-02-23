import { getOverview } from "@mfc/helpers/api/overview";

export const useGetOverview = () => {
  async function request(
    onSuccess: Function,
    onError: Function,
  ) {
    try {
     
      const res: any = await getOverview();
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
    }
  }

  return [
    request,
  ];
}