import IcFolder from "@mfc/assests/icons/chat/ic_folder.svg";
import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";
import IcArrowLeft from "@mfc/assests/icons/chat/ic_arrow_left.svg";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import ChatContent from "@mfc/nobi-components/chat/ChatContent";
import ChatInput from "@mfc/nobi-components/chat/ChatInput";
import {ChatGroup, LastMsg} from "@mfc/helpers/interfaces/chat";
import {useAppDispatch, useAppSelector} from "@mfc/redux/hooks";
import {isEmpty, removeDuplicate} from "@mfc/helpers/utils/common";
import {useGetHistoryGroup} from "@mfc/nobi-hooks/chat/useGetHistoryGroup";
import {setMessageDraft} from "@mfc/redux/slices/chat";
import {useCreateGroup} from "@mfc/nobi-hooks/chat/useCreateGroup";
import {useHandlerSendFiles} from "@mfc/nobi-hooks/chat/useHandlerSendFiles";
import {GROUP_TYPES} from "@mfc/helpers/constants/constants";
import {createSnackBar} from "@mfc/helpers/utils/snackbar";
import {useRouter} from "next/router";
import { useTranslations } from "next-intl";

interface ChatDetailProps {
  socket: any;
  source: any;
  groupSelected: ChatGroup | null;
  handleRefreshGroups: Function;
  openListAttachmentByGroup: Function;
  hiddenChatMessage: boolean;
  //mobile
  onStepMessageMobile: Function,
  onBackListGroupMobile: Function,
  //mobile
  setGroupSelected: Function;
}

const ChatDetail = ({ socket, source, groupSelected, handleRefreshGroups, openListAttachmentByGroup, hiddenChatMessage, onStepMessageMobile, onBackListGroupMobile, setGroupSelected }: ChatDetailProps) => {
  const t = useTranslations();
  const commandChat = source === "SCHOOL" ? "cc" : "cg";
  const commandSeen = source !== "SCHOOL" ? "gs" : "cs";
  const commandReaction = "react";
  const listMessageRef: any = useRef(null);
  const scrollToBottomMessageRef: any = useRef(null);
  const router = useRouter()

  const dispatch = useAppDispatch();
  const groupId: string = groupSelected?.id?.toString() ?? '';
  const isDraft = !isEmpty(groupId) && `${groupId}`?.includes("user_");
  const { newMessage, messageDraft } = useAppSelector((state) => state.chat);
  const [requestHistoryGroup] = useGetHistoryGroup();
  const [requestCreateGroup] = useCreateGroup();
  const [handleSendListFile] = useHandlerSendFiles();

  const [messagesData, setMessagesData] = useState<Array<LastMsg> | any>([]);
  const [messageInput, setMessageInput] = useState<string>("");
  const inputEl = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [hasMoreMessage, setHasMoreMessage] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [moreBackward, setMoreBackward] = useState<any>(null);
  const [messageReply, setMessageReply] = useState<any>(null);
  const [messageReact, setMessageReact] = useState<any>(null);

  const { profile, users } = useAppSelector((state) => state.common);

  const fetchHistory = async (firstId?: number) => {
    if (groupId) {
      setMoreBackward(null);
      requestHistoryGroup(
        groupId,
        setLoading,
        (response: any) => {
          const length = response?.items?.length;
          setHasMoreMessage(length === 20);
          setMoreBackward(length === 20 ? response?.items[length - 1].id : null);
          if (firstId) {
            const historyMessage: Array<LastMsg> = [...response?.items];
            setMessagesData((prevMessages: any[]) => removeDuplicate([...prevMessages, ...historyMessage]));
          } else {
            setMessagesData([...response?.items]);
          }
        },
        (error: any) => {
        },
        firstId,
      ).then(r => {
      });
    }
  };

  //------------load-more------------
  const handleScroll = () => {
    const container = listMessageRef.current;
    
    if (container) {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;
      if (scrollTop <= (clientHeight - scrollHeight + 1) && !loading) {
        // Load more data when scrolling to the top of the container
        if (moreBackward) {
          fetchHistory(moreBackward);
        }
      }
    }
  };
  const scrollToBottom = () => {
    if (listMessageRef.current && listMessageRef.current) {
      const container = listMessageRef.current;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'auto'
        /* you can also use 'auto' behaviour
           in place of 'smooth' */
      });
    }
  }
  useEffect(() => {
    scrollToBottom();
  }, [groupSelected]);

  useEffect(() => {
    const container = listMessageRef.current;

    // Attach the handleScroll function to the scroll event of the container
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }

    // Detach the event listener when the component is unmounted
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [loading, moreBackward, listMessageRef]); // Reattach the event listener when loading changes
  //------------load-more------------

  const handleSendMessage = () => {
    if (messageInput.trim() !== "") {
      if (messageInput?.length <= 5000) {
        sendMessageSocket({ text: messageInput, reply: messageReply }).then(r => {
        });
        setMessageInput("");
        setMessageReply(null);
        dispatch(setMessageDraft({ ...messageDraft, [`${groupId}`]: "" }));
      } else {
        createSnackBar({ message: t("IDS_MESSAGE_EXCEEDS_LIMIT") });
      }
      if (inputEl.current) inputEl.current?.focus();
    }
  };

  const sendMessageSocket = async (content: any) => {
    let id = groupId;
    if (isDraft && groupId?.includes("user_")) {
      const uai = groupSelected?.uai ?? '';
      const newGroup = await requestCreateGroup(uai, content);
      id = newGroup?.id;
      handleRefreshGroups(newGroup, groupId);
    }
    if (socket) {
      socket?.emit(commandChat, {
        groupId: id,
        content,
      });
    }
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const listFile = event?.target?.files || [];
    if (listFile?.length <= 10) {
      await handleSendListFile(Object.values(listFile), groupId, sendMessageSocket);
    } else {
      createSnackBar({ message: t("IDS_MAX_FILES_10")});
    }
    if (fileRef.current) {
      fileRef.current.value = "";
    }
    if (inputEl) inputEl.current?.focus();
  };

  const onReaction = (msgId: number, type: string) => {
    if (socket) {
      socket?.emit(commandReaction, {
        messageId: msgId,
        type: type,
      });
    }
  }
  const onReply = (message: any) => {
    if (message !== undefined && message !== null) {
      setMessageReply(message);
    }
  }
  const cancelReply = () => {
    setMessageReply(null);
  }
  useEffect(() => {
    if (groupId) {
      if (isDraft) {
        setMessagesData([]);
      } else {
        fetchHistory().then(r => {
        });
      }
      if (inputEl.current) inputEl.current?.focus();
    }
    // eslint-disable-next-line
  }, [groupId]);

  useEffect(() => {
    if (groupId == newMessage?.groupId) {
      let arr = [newMessage, ...messagesData];
      setMessagesData(Array.from(new Set([...arr.map(i => JSON.stringify(i))])).map(i => JSON.parse(i)));
    }
  }, [newMessage]);

  useEffect(() => {
    if (socket) {
      socket?.on("react", (message: any) => {
        setMessageReact(message);
      });
    }
    // eslint-disable-next-line
  }, [socket]);
  useEffect(() => {
    if (messagesData && messagesData.length && messageReact?.messageIdStr) {
      let findIdx = messagesData.findIndex((it: any) => it?.id?.toString() === messageReact?.messageIdStr);
      if (messagesData[findIdx]) {
        let findIdxReact = (messagesData[findIdx].content?.reactions || []).findIndex((it: any) => it.actorId === messageReact.actorId);
        if ((messagesData[findIdx].content?.reactions ?? [])[findIdxReact]) {
          messagesData[findIdx].content.reactions[findIdxReact] = messageReact;
        } else {
          messagesData[findIdx] = {
            ...messagesData[findIdx],
            content: {
              ...messagesData[findIdx].content,
              'reactions': [
                ...(messagesData[findIdx].content?.reactions || []),
                messageReact
              ]
            }
          }
        }
        setMessagesData([...messagesData]);
      }
    }
  }, [messageReact])

  // Seen message when chat box is opened
  useEffect(() => {
    if (!!groupSelected?.myLastSeen && groupSelected?.lastMessageId > groupSelected?.myLastSeen && socket) {
      socket?.emit(commandSeen, {
        groupId: groupSelected?.id?.toString(),
        messageId: groupSelected?.lastMessageId?.toString(),
      });
    }
    setMessageInput(messageDraft[groupId] || "");
    setMessageReply(null);
  }, [groupSelected]);

  const member = (groupSelected?.members ?? []).find((member: any) => member?.refId !== profile?.uai);
  const userDetail = (users ?? []).find((v: any) => v.id === member?.refId);

  return (
    <div className={`flex flex-1 w-full flex-col border-x border-Neutral-Gray-4 ${hiddenChatMessage ? "mobile-none" : ""}`}>
      <div className="flex flex-row justify-between px-3 py-3 lg:px-5 lg:pt-4 lg:pb-2 border-b border-b-Neutral-Gray-4 h-[48px]">
        <div className="flex gap-2 lg:gap-1">
          <Image
            src={IcArrowLeft.src}
            alt=""
            width={24} height={24}
            className="block lg:hidden cursor-pointer w-[24px] h-[24px]"
            onClick={() => onBackListGroupMobile()}
          />
          <p
            className="text-16-24 m-auto text-primary font-inter-700 line-clamp-1 cursor-pointer"
            onClick={() => {
              if(groupSelected?.type === GROUP_TYPES.ROOM) {
                let _refId = groupSelected?.refId?.replace("CL","");
                router.push({ pathname: `/account/my-courses/${_refId}` });
              }
            }}
          >
            {groupSelected?.type === GROUP_TYPES.ROOM ? groupSelected.name : (userDetail?.name || groupSelected?.name)}</p>
        </div>
        <Image src={IcInfo.src} alt="" width={24} height={24} className="cursor-pointer lg:hidden" onClick={() => onStepMessageMobile(1)}/>
        <div className="flex flex-row items-center cursor-pointer mobile-none" onClick={() => openListAttachmentByGroup()}>
          <span className="text-16-24 mr-2 text-[#6D6D6D]">{t("IDS_ATTACHMENTS")} </span>
          <Image src={IcFolder.src} alt="" width={24} height={24} />
        </div>
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <ChatContent
          setGroupSelected={setGroupSelected}
          listMessageRef={listMessageRef}
          messages={messagesData}
          onReaction={onReaction}
          scrollToBottomMessageRef={scrollToBottomMessageRef}
          onReply={onReply}
          chatType={groupSelected?.type || ""}
        />
        <ChatInput
          fileRef={fileRef}
          messageInput={messageInput}
          setMessageInput={setMessageInput}
          handleSendMessage={handleSendMessage}
          handleImportFile={handleImportFile}
          messageData={messageReply}
          cancelReply={cancelReply}
        />
      </div>
    </div>
  )
}

export default ChatDetail;