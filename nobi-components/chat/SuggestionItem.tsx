import {useAppSelector} from "@mfc/redux/hooks";
import {isEmpty} from "@mfc/helpers/utils/common";
import {AVATAR_DEFAULT, GROUP_TYPES} from "@mfc/helpers/constants/constants";
import {Avatar} from "@mui/material";
import React from "react";

interface SuggestionItemProps {
  type: string;
  searchItem: any;

  onSelectItem(): void;
}

const SuggestionItem = ({type, searchItem, onSelectItem}: SuggestionItemProps) => {
  const {profile, users} = useAppSelector((state) => state.common);

  const showAvatarMember = () => {
    if (isEmpty(searchItem)) return <></>;
    if (type === "group") {
      const firstMember = searchItem.members[0];
      const user = (users || []).find((v: any) => v.id === firstMember?.refId);
      if (user?.avatar) {
        return (
          <Avatar className="w-12 h-12 mr-3" src={user?.avatar} alt={"avatar"} />
        );
      } else {
        return (
          <Avatar
            sx={{ bgcolor: "#252EAE" }}
            className="uppercase text-12-12 !text-white w-12 h-12 mr-3"
          >
            {user?.name?.substring(0, 1)}
          </Avatar>
        );
      }
    }

    const user = users.find((v: any) => Number(v.id) === Number(searchItem?.id));
    if (searchItem?.avatar || user?.avatar) {
      return (
        <Avatar className="w-12 h-12 mr-3" src={searchItem?.avatar || user?.avatar} alt={"avatar"} />
      );
    } else {
      return (
        <Avatar
          sx={{ bgcolor: "#252EAE" }}
          className="uppercase text-12-12 !text-white w-12 h-12 mr-3"
        >
          {searchItem?.name?.substring(0, 1) || user?.name?.substring(0, 1)}
        </Avatar>
      );
    }
  };

  const getName = (group: any, users: any, profile: any) => {
    if (group?.type === "P2P") {
      const peerUser = group?.members?.find(
        (member: any) => member?.refId !== profile?.uai
      );
      const peerUserDetail = users.find((v: any) => v.id === peerUser?.refId);
      return peerUserDetail?.name;
    }
    return group?.name;
  };
  const showGroupName = () => {
    if (searchItem?.type === "P2P") {
      const member = (searchItem.members || []).find((member: any) => member?.refId !== profile?.uai);
      const userDetail = (users || []).find((v: any) => v.id === member?.refId);
      return userDetail?.name
    }
    return searchItem.name;
  };

  return (
    <div
      className={`flex flex-row items-start w-full px-5 py-2 relative`}
      onClick={onSelectItem}
    >
      {showAvatarMember()}
      <div className="flex flex-1 flex-col">
        <p className="text-14-20 lg:text-16-24 text-primary font-inter-500 mb-1">{showGroupName()}</p>
      </div>
    </div>
  )

}
export default SuggestionItem
