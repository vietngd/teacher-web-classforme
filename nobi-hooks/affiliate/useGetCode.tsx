import {getCode} from "@mfc/helpers/api/affiliate";

export const useGetCode = () => {
  async function request(
    onSuccess: Function,
  ) {
    try {
      const res: any = await getCode();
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
};

