import {createMyPayment, updateMyPayment} from "@mfc/helpers/api/myPayments";

export const useSaveMyPayment = () => {

  async function request(
    payload: any,
    setLoading: Function,
    onSuccess: Function,
    onError: Function,
    id?: any,
  ) {
    try {
      setLoading(true);
      const res: any = id ? await updateMyPayment(id, payload) : await createMyPayment(payload);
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