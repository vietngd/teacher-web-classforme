import { StudentClassParams } from "@mfc/helpers/interfaces/my-courses";
import { getStudentList } from "@mfc/helpers/api/my-courses";

export const useGetStudentList = () => {
  async function request(
    params: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getStudentList(params);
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
