import { getStudentAssignment } from "@mfc/helpers/api/my-courses";

export const useGetStudentAssignment = () => {
  async function request(
    params: string,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getStudentAssignment(params);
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
