import { getLessonAssignment } from "@mfc/helpers/api/lesson";

export const useGetLessonAssignment = () => {
  async function request(
    assignmentId: any,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res = await getLessonAssignment(assignmentId);
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
    }
  }

  return [request];
};
