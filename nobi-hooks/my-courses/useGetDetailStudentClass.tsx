import {
  getAssignmentDetail,
  getDetailTeachingClass,
  getDetailTeachingClassTeacher,
} from "@mfc/helpers/api/my-courses";

export const useGetDetailMyCourses = () => {
  async function request(
    params: string,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getDetailTeachingClass(params);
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

export const useGetDetailMyCoursesEvaluate = () => {
  async function request(
    params: string,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getDetailTeachingClassTeacher(params);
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

export const useGetDetailAssignment = () => {
  async function request(
    params: string,
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res: any = await getAssignmentDetail(params);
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
