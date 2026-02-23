import {ChatGroup} from "@mfc/helpers/interfaces/chat";
import {useGetGroupDetail} from "@mfc/nobi-hooks/chat/useGetGroupDetail";
import { useGetGroupMemberDetail } from "./useGetGroupMemberDetail";
import {CHAT_STATUS_TABS} from "@mfc/helpers/constants/constants";

export const useReceiveMessage = () => {
  const [requestGetGroupDetail] = useGetGroupDetail();
  const [requestGetGroupMemberDetail] = useGetGroupMemberDetail();

  async function request(
    socket: any,
    message: any,
    groupId: any,
    commandSeen: any,
    groups: any[],
    setGroups: Function,
    selectedType: string,
    selectedTab: string,
    getMemberOnlineAsync: Function,
  ) {
    // update list group nth
    let newGroups: Array<ChatGroup> = groups;
    const groupIdx = groups?.findIndex((group: any) => group?.id === message?.groupId);

    if (groupIdx === -1 && message?.groupId) {
      if (selectedTab === CHAT_STATUS_TABS.ARCHIVE) {
        const group = await requestGetGroupDetail(message?.groupId);
        if (group && group.type == selectedType) {
          newGroups = [group, ...newGroups];
        }
      } else {
        const groupDetail = await requestGetGroupMemberDetail(message?.groupId);
        if (groupDetail?.myMembership?.status !== "ARCHIVED") {
          const group = await requestGetGroupDetail(message?.groupId);
          if (group && group.type == selectedType) {
            newGroups = [group, ...newGroups];
          }
        }
      }
    }
    // update seen message when group is opening
    newGroups = newGroups?.map((group: any) => {
      if (group?.id?.toString() === message?.groupId?.toString()) {
        // console.log("message", message);
        // console.log("groupId", groupId);

        // handle income message in opening group
        if (message?.groupId?.toString() === groupId?.toString()) {
          socket?.emit(commandSeen, {
            groupId: groupId?.toString(),
            messageId: message?.id?.toString(),
          });
        }
        return {
          ...group,
          chatLastMessageId: message?.id,
          lastMessageId: message?.id,
          lastMsg: {...message},
          myLastSeen: groupId === group?.id ? message?.id : group?.myLastSeen,
        };
      }
      return group;
    });
    newGroups.sort((a: any, b: any) => b?.lastMessageId - a?.lastMessageId);
    setGroups(newGroups);
    getMemberOnlineAsync(newGroups);
  }

  return [
    request,
  ];
}