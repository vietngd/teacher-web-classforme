import {GetSubmissionsParams} from "@mfc/helpers/interfaces/myTeacherCourses";
import {getListingSubmission} from "@mfc/helpers/api/myTeacherCourses";

export const useGetListingSubmission = () => {
  async function request(
    params: GetSubmissionsParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await getListingSubmission(params);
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