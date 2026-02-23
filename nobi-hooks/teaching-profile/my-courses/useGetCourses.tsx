import { GetCourses, GetGeneralInfo, getTeacherApproved } from "@mfc/helpers/api/myTeacherCourses";
import { GetCoursesParams } from "@mfc/helpers/interfaces/myTeacherCourses";

export const useGetCourses = () => {
  async function request(
    params: GetCoursesParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await GetCourses(params);
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false)
    }
  }

  return [request];
}

export const useGetTeacherApproved = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await getTeacherApproved();
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false)
    }
  }

  return [request];
}

export const useGetGeneralInfo = () => {
  async function request(
    params: [],
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await GetGeneralInfo();
      if (res.data) {
        onSuccess(res?.data?.data as any);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false)
    }
  }
  return [request];
}