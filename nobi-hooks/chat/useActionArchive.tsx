import axios from "axios";
import {actionArchive} from "@mfc/helpers/api/chat";

export const useActionArchive = () => {
  async function request(
    id: number,
    action: string,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await actionArchive(id, action);
      if (res.data) {
        onSuccess(res?.data?.data);
      }
    } catch (error) {
      onError(error);
    } finally {
    }
  }

  return [
    request,
  ];
}