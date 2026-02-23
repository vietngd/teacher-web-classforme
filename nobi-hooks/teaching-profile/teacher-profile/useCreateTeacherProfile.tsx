import { createTeacherProfile } from "@mfc/helpers/api/teacher";

export const useCreateTeacherProfile = () => {
  async function request(
    data: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await createTeacherProfile(data);
      if (res?.data) {
        onSuccess(res?.data);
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