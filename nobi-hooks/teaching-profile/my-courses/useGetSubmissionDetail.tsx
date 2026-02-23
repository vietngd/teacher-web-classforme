import { getSubmissionDetail } from "@mfc/helpers/api/myTeacherCourses";

export const useGetSubmissionDetail = () => {
  async function request(
    submissionId: number,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getSubmissionDetail({
        submissionId: submissionId,
      });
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
