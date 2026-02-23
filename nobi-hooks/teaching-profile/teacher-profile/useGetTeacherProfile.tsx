import { getGeneralGeoData, getGeneralInfo, getTeacherProfile } from "@mfc/helpers/api/teacher";

export const useGetTeacherProfile = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getTeacherProfile();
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