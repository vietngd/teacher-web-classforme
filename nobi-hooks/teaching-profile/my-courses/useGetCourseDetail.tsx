import {getCourseDetail} from "@mfc/helpers/api/myTeacherCourses";

export const useGetCourseDetail = () => {
  async function request(
    courseId: number,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {

      const res: any = await getCourseDetail({courseId: courseId});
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