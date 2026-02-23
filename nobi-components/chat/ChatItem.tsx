import { Avatar, Badge } from "@mui/material";
import { convertMiniSecond, isEmpty } from "@mfc/helpers/utils/common";
import { ACTION_ARCHIVE, AVATAR_DEFAULT, CHAT_STATUS_TABS, GROUP_TYPES } from "@mfc/helpers/constants/constants";
import { useAppSelector } from "@mfc/redux/hooks";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import IcThreeDots from "@mfc/assests/icons/chat/ic_three_dots.svg";
import { useActionArchive } from "@mfc/nobi-hooks/chat/useActionArchive";
import DeleteIcon from "@mfc/assests/images/payment/ic_delete.svg";
import IcArchive from "@mfc/assests/icons/ic_archive.svg";
import { MyPoppover } from "@mfc/nobi-components/common/popover/NobiPoppover";
import { renderDate } from "@mfc/helpers/utils/chat";
import { useTranslations } from "next-intl";
import { startSupportChat } from '@mfc/helpers/api/chat'

export interface IChat {
  id: any;
  name: string;
  latestMessage: string;
  time: number;
  type: string;
  members: Array<any>;
  refId: string;
  lastMedias: Array<any>;
  lastFiles: Array<any>;
  myLastSeen: any;
  lastMessageId: any;
  avatar?: string;
}

interface IChatProps {
  message: IChat;
  isSelected: boolean;
  selectedTab: string;

  onSelectItem(message: IChat | null): void;

  fetchGroups(): void;
}

const ChatItem = (props: IChatProps) => {
  const { message, isSelected, selectedTab, onSelectItem, fetchGroups } = props;
  const { profile, users } = useAppSelector((state) => state.common);
  const actionRef: any = useRef(null);
  const [requestActionArchive] = useActionArchive();
  const t = useTranslations();
  const isDraft = !isEmpty(message?.id) && `${message?.id}`?.includes("user_");
  const [isHover, setIsHover] = useState<boolean>(false);
  const [showStorage, setShowStorage] = useState<boolean>(false);

  const isSeenLastMessage = (el: any) => {
    if (el?.myLastSeen < 0) return false;
    return el?.myLastSeen < el?.lastMessageId;
  };

  const onSelect = async () => {
    if (message.type === GROUP_TYPES.SUPPORT && message.id === -1) {
      const member = (message?.members ?? []).find((member: any) => member?.refId !== profile?.uai)
      const userDetail = (users ?? []).find((v: any) => v.id === member?.refId)
      if (userDetail) {
        const res: any = await startSupportChat(userDetail.uai)
        fetchGroups()
        onSelectItem(res.data?.data)
      }
    } else {
      onSelectItem(message)
    }
  }

  const handlerActionArchive = () => {
    setShowStorage(false);
    requestActionArchive(
      message.id,
      selectedTab === CHAT_STATUS_TABS.ARCHIVE ? ACTION_ARCHIVE.UNARCHIVE : ACTION_ARCHIVE.ARCHIVE,
      (res: any) => {
        fetchGroups();
        if (isSelected) {
          onSelectItem(null)
        }
      },
      (error: any) => {
      }).then(r => {
      });
  }

  const onMouseOver = () => {
    if (message?.type !== GROUP_TYPES.SUPPORT) setIsHover(true);
  };

  const onMouseLeave = () => {
    setIsHover(false);
  }

  const showAvatarMember = (members: any[]) => {
    if (isEmpty(members)) return <></>;

    if (message?.type === GROUP_TYPES.ROOM) {
      const firstMember = members[0];
      const user = (users ?? []).find((v: any) => v.id === firstMember?.refId);
      if (user?.avatar) {
        return (
          <Avatar className="w-12 h-12 mr-3" src={user?.avatar} alt={message.name} />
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
    if (message?.type === GROUP_TYPES.P2P || message?.type === GROUP_TYPES.SUPPORT) {
      const member = (members ?? []).find((member: any) => member?.refId !== profile?.uai);
      const userDetail = (users ?? []).find((v: any) => v.id === member?.refId);
      return (
        <Badge
          overlap="circular"
          className={"mr-3"}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={
            userDetail?.checkOnline ? <div className={"bg-[#05B555] w-2 h-2 rounded-full"}></div> : null
          }
        >
          {
            userDetail?.avatar ?
              <Avatar className="w-12 h-12" src={userDetail?.avatar} alt={message.name} />
              :
              <Avatar
                sx={{ bgcolor: "#252EAE" }}
                className="uppercase text-12-12 !text-white w-12 h-12"
              >
                {userDetail?.name?.substring(0, 1)}
              </Avatar>
          }

        </Badge>
      );
    }
    const userDetail = members[0];
    if (userDetail?.avatar) {
      return (<Avatar className="w-12 h-12 mr-3" src={userDetail?.avatar || (message.avatar || AVATAR_DEFAULT)} alt={message.name} />);
    } else {
      return (
        <Avatar
          sx={{ bgcolor: "#252EAE" }}
          className="uppercase text-12-12 !text-white w-12 h-12"
        >
          {userDetail?.name?.substring(0, 1)}
        </Avatar>
      )
    }

  };

  const showGroupName = () => {
    if (message?.type === GROUP_TYPES.P2P || message?.type === GROUP_TYPES.SUPPORT) {
      const member = (message.members ?? []).find((member: any) => member?.refId !== profile?.uai);
      const userDetail = (users ?? []).find((v: any) => v.id === member?.refId);
      return userDetail?.name
    }
    return message.name;
  };

  const checkFileType = (file: any) => {
    // if (file?.type?.startsWith("audio")) return "Tin nhắn âm thanh";
    // if (file?.type?.startsWith("image") || file?.type?.startsWith("video")) return "Tin nhắn hình ảnh";
    // return "Tin nhắn đính kèm tệp";
  };

  const getPreviewMessage = () => {
    if (!isEmpty(message?.lastMedias) || !isEmpty(message?.lastFiles)) return t('IDS_MESSAGE_FILE')
    return message.latestMessage;
    // return checkFileType(message?.medias?.[0] || message?.files?.[0]);
  };

  ////------- MOBILE: show luu tru ------------
  const onClickOutside = (event: { target: any; }) => {
    if (actionRef.current && !actionRef.current.contains(event.target)) {
      setShowStorage(false);

    }
  };
  useEffect(() => {
    // Bind the event listener
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [actionRef]);
  ////------- MOBILE: show luu tru ------------

  return (
    <div className="relative">
      <div
        className={`flex flex-row items-start w-full px-5 py-2 relative ${isSelected ? "bg-blue-200" : ""}`}
        onClick={onSelect}
        onMouseOver={onMouseOver}
        onMouseLeave={onMouseLeave}
      >
        {!isEmpty(message?.members) && !isEmpty(users) && !isDraft && showAvatarMember(message?.members || [])}
        {isDraft && showAvatarMember([message])}

        <div className="flex flex-1 flex-col">
          <div className="flex flex-row justify-between items-center">

            <p className="text-16-24 text-primary font-inter-500 mb-1 line-clamp-1 flex-1">{showGroupName()}</p>
            {message.time ?
              <div className="hidden flex-row justify-end items-center h-6 lg:flex">
                {isHover ?
                  <MyPoppover
                    label={
                      <Image
                        className="cursor-pointer"
                        width={16}
                        height={16}
                        src={IcThreeDots.src}
                        alt=""
                      />
                    }
                    content={
                      <div
                        className={selectedTab === CHAT_STATUS_TABS.ARCHIVE ? "w-[106px]" : "w-[80px]"}
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                        }}
                      >
                        <div
                          className="flex flex-row justify-around items-center bg-white shadow-lightBlack rounded gap-1 p-1"
                          onClick={() => handlerActionArchive()}
                        >
                          <div className="flex flex-row justify-around items-center gap-2 rounded ">
                            <Image src={selectedTab === CHAT_STATUS_TABS.ARCHIVE ? DeleteIcon.src : IcArchive.src} alt="" width={16} height={16} className="cursor-pointer" />
                            <p className="text-14-20 font-inter-400 text-gray-5c5c5c cursor-pointer">
                              {selectedTab === CHAT_STATUS_TABS.ARCHIVE ? t('IDS_UNARCHIVE') : t('IDS_ARCHIVE')}
                            </p>
                          </div>
                        </div>
                      </div>
                    }
                    position={"right-0"}
                  />
                  :
                  <p className="hidden text-14-20 text-neutral-gray-2 font-inter-400 lg:flex">{renderDate(message.time)} </p>
                }
              </div>
              :
              null
            }

            <p className="flex lg:hidden text-14-20 text-neutral-gray-2 font-inter-400">{renderDate(message.time)} </p>

          </div>
          <div className={"flex flex-row justify-between items-center"}>
            <p className="text-16-24 text-gray-88 font-inter-400 lg:truncate lg:w-[calc(334px-136px)] truncate overflow-hidden w-[calc(100vw-136px)]">{getPreviewMessage()}</p>
            {/* {isSeenLastMessage(message) && <div className="w-2 h-2 bg-[#ec534a] rounded-3xl" />} */}
          </div>
        </div>
      </div>

      {/* ////------- MOBILE: show luu tru ------------ */}
      {message?.type !== GROUP_TYPES.SUPPORT &&
        <div ref={actionRef} onClick={() => { }} className="absolute flex lg:hidden flex-col items-end px-5 py-2 z-50 bottom-2 right-0">
          <div className="relative">
            <Image
              className="cursor-pointer"
              width={16}
              height={16}
              src={IcThreeDots.src}
              alt=""
              onClick={() => setShowStorage(!showStorage)}
            />
            {
              showStorage &&
              <div
                className={`absolute ${selectedTab === CHAT_STATUS_TABS.ARCHIVE ? "left-[-80px]" : "left-[-60px]"}`}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                }}
              >
                <div
                  className="flex flex-row justify-around items-center bg-white shadow-lightBlack rounded gap-1 p-1"
                  onClick={() => handlerActionArchive()}
                >
                  <div className="flex flex-row justify-around items-center gap-2">
                    <Image src={selectedTab === CHAT_STATUS_TABS.ARCHIVE ? DeleteIcon.src : IcArchive.src} alt="" width={16} height={16} />
                    <p className="text-12-16 font-inter-400 text-gray-5c5c5c cursor-pointer">{selectedTab === CHAT_STATUS_TABS.ARCHIVE ? t("IDS_UNARCHIVE") : t("IDS_ARCHIVE")}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      }
      {/* ////------- MOBILE: show luu tru ------------ */}
    </div>

  )
}

export default ChatItem;
