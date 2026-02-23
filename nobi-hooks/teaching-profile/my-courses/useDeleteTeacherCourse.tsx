import {deleteTeacherCourse} from "@mfc/helpers/api/myTeacherCourses";

export const useDeleteTeacherCourse = () => {
  async function request(
    id: number,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await deleteTeacherCourse(id);
      if (res?.data) {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}