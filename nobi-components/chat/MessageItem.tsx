import { Avatar } from "@mui/material";
import React, { useEffect, useMemo, useRef, useState } from "react";
import IcLike from "@mfc/assests/icons/chat/ic_like.svg";
import IcLove from "@mfc/assests/icons/chat/ic_love.svg";
import IcCare from "@mfc/assests/icons/chat/ic_care.svg";
import IcWow from "@mfc/assests/icons/chat/ic_wow.svg";
import IcHaha from "@mfc/assests/icons/chat/ic_haha.svg";
import IcSad from "@mfc/assests/icons/chat/ic_sad.svg";
import IcThreeDots from "@mfc/assests/icons/chat/ic_three_dots.svg";
import IcReply from "@mfc/assests/icons/chat/ic_reply.svg";
import IcCopy from "@mfc/assests/icons/chat/ic_copy.svg";
import Image from "next/image";
import { LastMsg } from "@mfc/helpers/interfaces/chat";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { CHAT_TYPE, getRoleByUai } from "@mfc/helpers/constants/constants";
import MediaView from "@mfc/nobi-components/chat/MediaView";
import AudioPlayer from "@mfc/nobi-components/chat/AudioPlayer";
import { setToast } from "@mfc/redux/slices/common";
import file_text from "@mfc/assests/images/chat/file_text.png"
import { renderDate } from "@mfc/helpers/utils/chat";
import IcArrowLineDown from "@mfc/assests/icons/chat/ic_arrow_line_down.svg"
import { convertFileSize, handleDownload, isEmpty, isURL } from "@mfc/helpers/utils/common";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

export interface IMessage {
  message: LastMsg,
  onReaction: Function,
  onReply: Function,
  chatType: string;
  setGroupSelected: Function;
}

const listEmotion = [
  { icon: IcLike, value: "like" },
  { icon: IcLove, value: "love" },
  { icon: IcCare, value: "care" },
  { icon: IcWow, value: "wow" },
  { icon: IcHaha, value: "haha" },
  { icon: IcSad, value: "sad" },
];

const MessageItem = (props: IMessage) => {
  const t = useTranslations();
  const { message, onReaction, onReply, chatType, setGroupSelected } = props;
  const fileType = ["medias", "files", "text"];
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { profile, users } = useAppSelector((state) => state.common);

  const userInfo = (users ?? []).find((v: any) => v.id === message?.refId);
  const userRep = (users ?? []).find((v: any) => v.id === message?.content?.reply?.refId);
  const isCurrentUser = message?.refId === profile?.uai;
  const ref: any = useRef(null);

  const isMedias = !isEmpty(message?.content?.reply?.content?.medias);
  const isFiles = !isEmpty(message?.content?.reply?.content?.files);

  const [isHover, setIsHover] = useState<boolean>(false);
  const [showReaction, setShowReaction] = useState<boolean>(false);
  const [isShowDataTeacher, setIsShowDataTeacher] = useState<boolean>(false);
  const onClickOutside = (event: { target: any }) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setShowReaction(false);
      setIsShowDataTeacher(false);
    }
  };
  const roleByUai: string = getRoleByUai(userInfo?.uai);

  useEffect(() => {
    // Bind the event listener
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [ref]);

  const onMouseOver = () => {
    // if (isCurrentUser) return;
    setIsHover(true);
  };

  const onMouseLeave = () => {
    // if (isCurrentUser) return;
    setIsHover(false);
  }

  const detectLink = (content: any) => {
    const words = content?.split(" ");
    const message = words?.map((word: string, i: number) => {
      if (isURL(word)) {
        return (
          <a key={i} href={word} target="_blank" rel="noopener noreferrer" className='underline text-primary'>
            {word}
          </a>
        );
      } else {
        return <span key={i}>{word} </span>;
      }
    });
    return <div className="text-14-20 lg:text-16-24 font-inter-400">{message}</div>;
  };

  const getMessage = (children: any, key: number) => {
    if (isCurrentUser)
      return (
        <div className="text-14-20 lg:text-16-24 font-inter-400" key={key}>
          {children}
        </div>
      );
    return children;
  };

  const onCopyData = () => {
    navigator.clipboard.writeText(message?.content?.text);
    dispatch(
      setToast({
        message: t("IDS_COPYED"),
        show: true,
        duration: 2000,
        type: 'success',
      })
    );
  };

  const getMessageContent = () => {
    const replyData = (content: any) => {
      if (isMedias) {
        return (
          <div className="flex flex-row gap-2">
            {content?.medias.map((item: any, idx: number) => {
              const images = item?.type?.startsWith('image')
              const videos = item?.type?.startsWith('video')
              if (images) return <Image key={idx} src={item?.url} alt="" width={40} height={40} className="w-[40px] h-[40px]" />
              if (videos) return <video key={idx} src={item?.url} preload="auto" className="max-w-[40px] max-h-[40px] rounded" />
            })}
          </div>
        )
      }
      if (isFiles) {
        return content?.files.map((item: any, idx: number) => {
          return <p key={idx} className="font-inter-500 text-12-14 text-[#B0B0B0] text-ellipsis overflow-hidden line-clamp-1">{item?.name}</p>
        })
      }
      return <p className="font-inter-400 text-12-16 text-[#B0B0B0] one-line-text">{content?.text}</p>

    }

    return fileType.map((key: string, idx: number) => {
      if (message?.content[key]) {
        switch (key) {
          case "medias":
            return getMessage(<MediaView key={idx} content={message?.content?.[key]} />, idx);
          case "files":
            return message?.content[key]?.map((item: any, idx: number) => {
              if (item?.type?.startsWith("audio")) {
                return getMessage(
                  <div className="bg-white px-4 py-2 rounded break-words" key={idx}>
                    <AudioPlayer file={item} />
                  </div>,
                  idx
                );
              }
              return getMessage(
                <div
                  key={idx}
                  className={`flex gap-2.5 w-auto ${isCurrentUser ? "bg-blue-ribbon-100" : "bg-white"} break-words`}
                  onClick={() => handleDownload(`${item?.url}&response-content-disposition=attachment;filename=${item?.name}`)}
                >
                  <Image
                    src={file_text}
                    alt="file"
                    width={48}
                    height={48}
                    className="w-[48px] h-[48px]"
                  />
                  <div key={idx} className="flex flex-col overflow-hidden gap-1">
                    <p className="font-inter-500 text-16-24 line-clamp-1" title={item?.name}>
                      {item?.name}
                    </p>
                    <div key={idx} className="flex justify-between h-6 items-center ">
                      <p className="font-inter-400 text-12-16 text-[#B0B0B0]" title={item?.size}>
                        {convertFileSize(item?.size || 0)}
                      </p>
                      <div className="w-6 h-6 flex justify-center items-center">
                        <Image src={IcArrowLineDown} alt="file" width={16} height={16} className="cursor-pointer" />
                      </div>
                    </div>
                  </div>

                </div>,
                idx
              );
            });
          default:
            return <div key={idx} className={`flex flex-col ${message?.content?.reply !== null ? "gap-1" : ""}`}>

              {message?.content?.reply !== null && message?.content?.reply !== undefined ? <div className="flex w-full gap-1">
                <div className="w-[3px] h-[44px] rounded bg-[#4D67FF]">

                </div>
                {isFiles ? <Image
                  key={idx} src={file_text?.src}
                  alt=""
                  width={48}
                  height={48}
                  className="w-[48px] h-[48px]" /> : null}
                <div className={`flex ${isMedias ? "flex-row-reverse" : "flex-col"} gap-1 flex-1 overflow-hidden`}>
                  <p className="font-inter-500 text-16-24">{userRep?.name}</p>

                  {replyData(message?.content?.reply?.content)}

                </div>
              </div> : null}
              <div>
                {getMessage(
                  <div className="w-auto min-w-[80px] rounded break-words" key={idx}>
                    {detectLink(message?.content?.text)}
                  </div>,
                  idx
                )}
              </div>
            </div>
        }
      }
      return null;
    });
  };
  const getLengthReaction = (reaction: Array<any> | null) => {
    let lengthReactions = 0;
    reaction?.forEach((item: any) => {
      if (item?.type != null) {
        lengthReactions++;
      }
    })
    return lengthReactions;
  }

  const showCopyMessage = useMemo(() => {
    if (message?.content?.files || message?.content?.medias) {
      return false;
    }
    return true;
  }, [message]);

  const showReactionData = () => {
    return (
      <div>
        {
          message?.content?.reactions?.length && (message?.content?.reactions ?? []).some((it: any) => it.type != null) ?
            <div className="flex p-1 rounded bg-[#ECF3FF] gap-1 text-12-16">
              {
                (message?.content?.reactions ?? []).map((item: any, idx: number) => {
                  if (idx < 3) {
                    return (listEmotion ?? []).map((icon, index) => {
                      if (item.type === icon.value) {
                        return <div className="]" key={index}>
                          <Image src={icon.icon.src} alt="" key={index} width={16} height={16} />
                        </div>
                      }
                    })
                  }
                })
              }
              {
                getLengthReaction(message?.content?.reactions) > 3 &&
                <div>+{message?.content?.reactions?.length - 3}</div>
              }

            </div>
            :
            null
        }

      </div>
    )
  }

  return (
    <div className={`flex ${isCurrentUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex ${isCurrentUser ? "flex-row-reverse" : "flex-row"} justify-start relative items-start w-fit gap-2`}>
        {
          userInfo?.avatar ?
            <Avatar
              onClick={() => {
                setIsShowDataTeacher(true);
              }}
              className={`w-10 h-10 ${!isCurrentUser && chatType == CHAT_TYPE.ROOM ? "mt-5 md:mt-5" : ""}`} src={userInfo?.avatar} alt={""} />
            :
            <Avatar
              onClick={() => {
                setIsShowDataTeacher(true);
              }}
              sx={{ bgcolor: "#252EAE" }}
              className={`w-10 h-10 uppercase text-12-12 !text-white ${!isCurrentUser && chatType == CHAT_TYPE.ROOM ? "mt-5 md:mt-5" : ""}`}
            >
              {userInfo?.name?.substring(0, 1)}
            </Avatar>
        }
        {!isCurrentUser && isShowDataTeacher ? (
          <div
            ref={ref}
            className={`flex flex-col-reverse xl:flex-col gap-1 left-0 top-[66px] items-end xl:items-start
             absolute z-[9999]`}
          >
            <div className="flex gap-2 flex-col max-w-max justify-start p-1 bg-white shadow-lightBlack rounded">
              <div
                className="flex flex-row justify-start items-center cursor-pointer"
                onClick={() => {
                  setGroupSelected(userInfo);
                }}
              >
                <p className="text-14-20 font-inter-400 text-gray-5c5c5c cursor-pointer">
                  Gửi tin nhắn
                </p>
              </div>
            </div>
          </div>
        ) : null}
        <div>
          <span className={`${(!isCurrentUser && chatType == CHAT_TYPE.ROOM) ? "!flex" : "!hidden"} text-14-20 md:text-14-20 text-gray-1 max-w-[calc(100vw_-_150px)] lg:max-w-xs xl:max-w-sm xxl:max-w-xl line-clamp-1 text-ellipsis`}>{`${userInfo?.name}`}</span>
          <div
            className={`flex flex-col px-2 pt-3 pb-2 gap-1 ${isCurrentUser ? "bg-blue-ribbon-100" : "bg-white"} rounded max-w-[calc(100vw_-_150px)] lg:max-w-xs xl:max-w-[370px] xxl:max-w-xl`}
            onMouseOver={onMouseOver}
            onMouseLeave={onMouseLeave}
          >
            {getMessageContent()}

            <div className={`min-w-[100px] flex flex-row ${isCurrentUser ? 'justify-start' : 'justify-end'} items-center h-6 gap-1`}>
              {showReactionData()}
              <div className="relative">
                {
                  isHover ?
                    <div className={`flex flex-row ${isCurrentUser ? 'justify-start' : 'justify-end'}`}>
                      <Image
                        className="cursor-pointer"
                        width={24}
                        height={24}
                        src={IcThreeDots.src}
                        alt=""
                        onClick={() => setShowReaction(!showReaction)} />
                    </div>
                    :
                    <p className="text-12-16 text-Neutral-Gray-4">{renderDate(message.createdAt)}</p>
                }

              </div>

            </div>
          </div>
          {
            showReaction ? <div ref={ref} className={`flex flex-col-reverse xl:flex-col  gap-1 ${isCurrentUser ? 'left-[-150px] items-start xl:items-end' : 'right-[-150px] items-end xl:items-start'} xl:absolute z-[9999] bottom-0`}>
              <div className="flex flex-col max-w-max justify-start p-1 bg-white shadow-lightBlack rounded">
                <div className="flex flex-row justify-start items-center">
                  <Image src={IcReply.src} alt="" width={16} height={16} className="mr-1 cursor-pointer" />
                  <p className="text-14-20 font-inter-400 text-gray-5c5c5c cursor-pointer"
                    onClick={() => {
                      setShowReaction(false);
                      onReply({ ...message, name: userInfo?.name })
                    }}
                  >Trả lời</p>

                </div>
                {
                  showCopyMessage &&
                  <div className="flex flex-row justify-start items-center cursor-pointer"
                    onClick={() => {
                      setShowReaction(false);
                      onCopyData();
                    }}
                  >
                    <Image src={IcCopy.src} alt="" width={16} height={16} className="mr-1" />
                    <p className="text-14-20 font-inter-400 text-gray-5c5c5c cursor-pointer">{t('IDS_COPY')}</p>
                  </div>
                }

              </div>
              <div className="flex flex-row max-w-max justify-start p-1 bg-white shadow-lightBlack rounded space-x-2">
                {
                  (listEmotion ?? []).map((item, index) => {
                    let checked = (message?.content?.reactions ?? []).some((it: any) => (it.type === item.value && it.actorId == profile?.uai));
                    return (
                      <div key={index} className="flex flex-col items-center">
                        <Image
                          src={item.icon.src}
                          alt=""
                          className="cursor-pointer"
                          width={16} height={16}
                          onClick={() => {
                            setShowReaction(false);
                            onReaction(message.id.toString(), checked ? null : item.value)
                          }}
                        />
                        {
                          checked &&
                          <div className="mt-0.5 w-[3px] h-[3px] bg-[#ec534a] rounded-[50%]"></div>
                        }
                      </div>
                    )
                  })
                }
              </div>
            </div> : null
          }
        </div>
        {/* <div className="w-[200px] !hidden lg:flex"></div> */}
      </div>
      <div className="flex-1"></div>
    </div>
  )
}

export default MessageItem;