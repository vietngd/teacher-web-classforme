import { ChatGroup } from "@mfc/helpers/interfaces/chat";

export const useRefreshGroups = () => {
  async function request(
    socket: any,
    commandSeen: any,
    group: ChatGroup,
    groups: Array<ChatGroup>,
    setGroupSelected: Function,
    setGroups: Function,
    removeDraftId?: string,
  ) {
    // Update groups
    let newGroups: any[] = groups;
    const groupIdx = groups?.findIndex((item: any) => {
      return item?.id === group?.id;
    });

    if (groupIdx === -1) {
      newGroups = [group, ...newGroups];
    }
    if (removeDraftId) newGroups = newGroups.filter((item: any) => item?.id !== removeDraftId);

    // Select group
    setGroupSelected(group);

    // Seen last message
    newGroups = newGroups?.map((item: any) => {
      if (item?.id?.toString() === group?.id?.toString()) {
        if (socket) {
          socket?.emit(commandSeen, {
            groupId: group?.id?.toString(),
            messageId: group?.lastMessageId?.toString(),
          });
        }
        return {
          ...item,
          myLastSeen: group?.lastMessageId,
        };
      }
      return item;
    });
    setGroups(newGroups.sort((a: any, b: any) => b?.lastMessageId - a?.lastMessageId));
  }

  return [
    request,
  ];
}