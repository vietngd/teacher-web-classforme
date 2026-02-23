import { getGeneralInfo } from "@mfc/helpers/api/teacher";

export const useGetGeneralInfo = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getGeneralInfo();
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false)
    }
  }

  return [
    request,
  ];
}