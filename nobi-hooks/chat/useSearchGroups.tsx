import {searchSuggestionsChat} from "@mfc/helpers/api/chat";
import {useAppDispatch, useAppSelector} from "@mfc/redux/hooks";
import {cacheUsers, cacheUsersFromGroups} from "@mfc/helpers/utils/chat";
import {setUsers} from "@mfc/redux/slices/common";

export const useSearchGroups = () => {
  const dispatch = useAppDispatch();
  const {users} = useAppSelector((state) => state.common);

  async function request(
    params: any,
    onSuccess: Function,
    onError: Function,
  ) {
    try {
      const res: any = await searchSuggestionsChat(params);
      if (res.data) {
        let response = res?.data?.data?.items || [];
        let resultCallback = {
          users: [] as any[],
          groups: [] as any[],
        };
        response?.forEach((item: any) => {
          if (item?.type === "user") resultCallback.users = [...resultCallback.users, item?.user];
          else if (item?.type === "group") resultCallback.groups = [...resultCallback.groups, item?.group];
        });
        cacheUsers(resultCallback.users, users, (value: any[]) => {
          dispatch(setUsers(value));
        });
        cacheUsersFromGroups(resultCallback.groups, users, (value: any[]) => {
          dispatch(setUsers(value));
        });
        onSuccess(resultCallback ?? []);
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