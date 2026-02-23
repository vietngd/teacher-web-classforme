import {createMyCourses, updateMyCourses} from "@mfc/helpers/api/myTeacherCourses";
import {MyCoursesDetail} from "@mfc/helpers/interfaces/myTeacherCourses";

export const useUpdateMyCourses = () => {
  async function request(
    body: MyCoursesDetail,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res = await updateMyCourses(body);
      if (res?.data) {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      onError(error);
    } finally {
    }
  }

  return [request];
};
