import { getGeneralGeoData, getGeneralInfo } from "@mfc/helpers/api/teacher";

export const useGetGeneralGeoData = () => {
  async function request(
    params: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getGeneralGeoData(params);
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