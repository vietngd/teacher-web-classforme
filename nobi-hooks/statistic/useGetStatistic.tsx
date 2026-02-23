import { getStatistic } from "@mfc/helpers/api/statistic";

export const useGetStatistic = () => {
  async function request(
    params: any,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getStatistic(params);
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