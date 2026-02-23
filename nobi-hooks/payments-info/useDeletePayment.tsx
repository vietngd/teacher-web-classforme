import {deletePayment} from "@mfc/helpers/api/myPayments";

export const useDeletePayment = () => {
  async function request(
    id: number,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      setLoading(true);
      const res: any = await deletePayment(id);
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