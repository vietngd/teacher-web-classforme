import { getUpcomingLesson } from "@mfc/helpers/api/lesson";

export const useGetUpcomingLesson = () => {
  async function request(
    params: {
      fromDate?: string;
      toDate?: string;
      page: number;
      size: number;
      sort?: string;
    },
    onSuccess: Function
  ) {
    try {
      const res = await getUpcomingLesson(params);
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
    } finally {
    }
  }

  return [request];
};
