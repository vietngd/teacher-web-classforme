import { createEvent } from "@mfc/helpers/api/calendar";

export const useCreateEvents = () => {
  async function request(
    body: {
      name: string;
      description: string;
      startAt: string;
    },
    onSuccess: Function,
    onError: Function
  ) {
    try {
      const res = await createEvent(body);
      if (res?.data) {
        onSuccess(res?.data);
      }
    } catch (error: any) {
      onError(error);
    } finally {
    }
  }
  return [request];
};
