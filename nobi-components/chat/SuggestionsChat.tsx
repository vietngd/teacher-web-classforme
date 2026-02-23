import React from "react";
import SuggestionItem from "@mfc/nobi-components/chat/SuggestionItem";
import {isEmpty} from "@mfc/helpers/utils/common";
import {useGetGroupDetail} from "@mfc/nobi-hooks/chat/useGetGroupDetail";
import GroupsEmpty from "@mfc/nobi-components/chat/GroupsEmpty";
import {CHAT_TYPE} from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

interface SuggestionsChatProps {
  resetSearch: any;
  searchResult: any;
  handleClearNotSeen: any;
  selectedType: string;
}

const SuggestionsChat = ({selectedType, searchResult, resetSearch, handleClearNotSeen}: SuggestionsChatProps) => {
  const [requestGetGroupDetail] = useGetGroupDetail();
  const t = useTranslations();

  const onSelectItem = async (data: any, type: "user" | "group") => {
    let group: any;
    if (type === "group" || !isEmpty(data?.groupId)) {
      group = await requestGetGroupDetail(data?.groupId || data?.id);
    } else {
      group = {...data, id: `user_${data.uai}`};
    }
    if (!isEmpty(group)) {
      handleClearNotSeen(group);
      resetSearch(group);
    }
  };

  return (
    <>
      {selectedType == CHAT_TYPE.P2P && searchResult?.users?.map((user: any, idx: number) => {
        return (
          <SuggestionItem
            key={idx}
            type={"user"}
            searchItem={user}
            onSelectItem={() => onSelectItem(user, "user")}
          />
        )
      })}
      {selectedType == CHAT_TYPE.ROOM && searchResult?.groups?.map((group: any, idx: number) => {
        return (
          <SuggestionItem
            key={idx}
            type={"group"}
            searchItem={group}
            onSelectItem={() => onSelectItem(group, "group")}
          />
        )
      })}
      {((selectedType == CHAT_TYPE.P2P && isEmpty(searchResult?.users)) || (selectedType == CHAT_TYPE.ROOM && isEmpty(searchResult?.groups))) && (
        <GroupsEmpty
          title={t("IDS_NO_SEARCH_RESULTS")}
          content={t("IDS_SEARCH_AGAIN")}
        />
      )}
    </>
  )
}
export default SuggestionsChat;