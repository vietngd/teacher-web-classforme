import {getMyPayments} from "@mfc/helpers/api/myPayments";

export const useGetMyPaymentsInfo = () => {
  async function request(
    setLoading: Function,
    onSuccess: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await getMyPayments();
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  return [
    request,
  ];
}