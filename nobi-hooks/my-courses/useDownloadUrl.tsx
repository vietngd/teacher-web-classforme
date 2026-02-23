import { getDownloadUrl } from "@mfc/helpers/api/my-courses";

export const useDownloadUrl = () => {
  async function request(url: string, onSuccess: Function, onError: Function) {
    try {
      const res: any = await getDownloadUrl(url);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
    }
  }

  return [request];
};
