import {deleteTeacherCourse, submitForApproval} from "@mfc/helpers/api/myTeacherCourses";

export const useSubmitApproval = () => {
  async function request(
    id: number,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await submitForApproval({
        id: id
      });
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