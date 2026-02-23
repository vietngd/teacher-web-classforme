import { createMyCourses } from "@mfc/helpers/api/myTeacherCourses";
import { MyCoursesDetail } from "@mfc/helpers/interfaces/myTeacherCourses";

export const useCreateMyCourses = () => {
  async function request(
    body: MyCoursesDetail,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      setLoading(true);
      const res = await createMyCourses(body);
      if (res?.data) {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
