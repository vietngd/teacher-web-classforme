import { StudentClassParams } from "@mfc/helpers/interfaces/my-courses";
import { getTeachingClass } from "@mfc/helpers/api/my-courses";

export const useGetMyCourses = () => {
  async function request(
    params: StudentClassParams,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getTeachingClass(params);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
