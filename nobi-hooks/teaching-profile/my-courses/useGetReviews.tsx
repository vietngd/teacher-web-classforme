import {
  GetGeneralInfo,
  getCommentRates
} from "@mfc/helpers/api/myTeacherCourses";
import { GetCoursesParams } from "@mfc/helpers/interfaces/myTeacherCourses";

export const useGetReviews = () => {
  async function request(
    params: GetCoursesParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getCommentRates(params);
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [request];
};

export const useGetGeneralInfo = () => {
  async function request(
    params: [],
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await GetGeneralInfo();
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
