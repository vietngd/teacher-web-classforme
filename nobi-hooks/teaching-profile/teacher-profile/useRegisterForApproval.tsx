import {deleteTeacherCourse, submitForApproval} from "@mfc/helpers/api/myTeacherCourses";
import { registerForApproval } from "@mfc/helpers/api/teacher";

export const useRegisterForApproval = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await registerForApproval();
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