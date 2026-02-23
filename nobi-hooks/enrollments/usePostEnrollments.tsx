import { postFeedback } from "@mfc/helpers/api/enrollment";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";

export const usePostEnrollments = () => {
  const dispatch = useAppDispatch();
  async function request(
    requestBody: {
      lessonId: string;
      rating: number;
      note: string;
    },
    setLoading: Function,
    onSuccess: Function,
    onError: Function
  ) {
    try {
      setLoading(true);
      const res: any = await postFeedback(requestBody);
      if (res.data?.code == "success") {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      onError();
    } finally {
      setLoading(false);
    }
  }

  return [request];
};
