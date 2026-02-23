import {getBanks} from "@mfc/helpers/api/myPayments";
export const useGetBanks = () => {

  async function request(
    onSuccess: Function,
  ) {
    try {
      const res: any = await getBanks();
      if (res.data && res?.data?.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
    } finally {
    }
  }

  return [
    request,
  ];
}