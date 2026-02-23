import { IconButton, InputAdornment, TextField, TextareaAutosize } from "@mui/material";
import IcPaperPlaneRight from "@mfc/assests/icons/chat/ic_paper_plane_right.svg";
import IcPaperClip from "@mfc/assests/icons/chat/ic_paper_clip.svg";
import IcSmiley from "@mfc/assests/icons/chat/ic_smiley.svg";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import IcXCircle from "@mfc/assests/icons/chat/ic_XCircle.svg";
import IcSearch from "@mfc/assests/icons/chat/ic_search.svg";
import { convertFileSize, isEmpty, stringNoSign } from "@mfc/helpers/utils/common";
import { EmojiConst } from "@mfc/helpers/utils/chat";
import file_text from "@mfc/assests/images/chat/file_text.png"
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { useTranslations } from "next-intl";

interface ChatInputProps {
  messageInput: string;
  setMessageInput: Function;
  handleSendMessage: Function;
  handleImportFile: Function;
  cancelReply: Function;
  fileRef: any;
  messageData: any
}

const ChatInput = ({ messageInput, setMessageInput, handleSendMessage, handleImportFile, fileRef, messageData, cancelReply }: ChatInputProps) => {
  const t = useTranslations();
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 1024;
  const isMedias = !isEmpty(messageData?.content?.medias);
  const isFiles = !isEmpty(messageData?.content?.files);

  const replyData = (content: any) => {
    if (!isEmpty(content?.text)) {
      return <p className="text-12-16 font-inter-400 text-[#6D6D6D] text-ellipsis overflow-hidden">
        {messageData?.content?.text}
      </p>;
    }
    if (!isEmpty(content?.medias)) {
      return <div className="flex flex-row gap-2">
        {content?.medias.map((item: any, idx: number) => {
          const images = item?.type?.startsWith('image')
          const videos = item?.type?.startsWith('video')
          if (images) return <Image key={idx} src={item?.url} alt="" width={40} height={40} className="w-[40px] h-[40px]" />
          if (videos) return <video key={idx} src={item?.url} preload="auto" className="max-w-[40px] max-h-[40px] rounded" />
        })}
      </div>
    }
    if (isFiles) {
      return <div className="flex flex-row gap-2">
        {content?.files.map((item: any, idx: number) => {
          return <div className="flex flex-row gap-2.5" key={idx}>
            <Image
              key={idx} src={file_text?.src}
              alt=""
              width={48}
              height={48}
              className="w-[48px] h-[48px]" />
            <div className="gap-1 flex flex-col">
              <p className="font-inter-500 text-16-24">{item?.name}</p>
              <p className="font-inter-400 text-12-16 text-[#B0B0B0]">
                {convertFileSize(item?.size || 0)}
              </p>
            </div>
          </div>
        })}
      </div>
    }
  }
  const emojiRef: any = useRef(null);
  const [showEmoji, setShowEmoji] = useState<boolean>(false);
  const [searchEmoji, setSearchEmoji] = useState<string>("");
  const [listEmoji, setListEmoji] = useState<Array<any>>(EmojiConst);

  const handleSearchIconEmoji = (e: any) => {
    setSearchEmoji(e.target.value);
    if (e.target.value.trim()) {
      let arr = [];
      arr = listEmoji.filter(it => stringNoSign(it.name.toLocaleLowerCase()).includes(stringNoSign(e.target.value.trim().toLocaleLowerCase())));
      setListEmoji([...arr]);
      return;
    }
    setListEmoji([...EmojiConst]);

  };

  const onClickOutside = (event: { target: any; }) => {
    if (emojiRef.current && !emojiRef.current.contains(event.target)) {
      setSearchEmoji("");
      setShowEmoji(false);
    }
  };

  useEffect(() => {
    // Bind the event listener
    document.addEventListener("click", onClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("click", onClickOutside);
    };
  }, [emojiRef]);

  const handleChangeShowOrCloseListEmoji = () => {
    setShowEmoji(prv => !prv);
    if (showEmoji) {
      setSearchEmoji("");
    }
  };
  const onEmojiClick = (emojiObject: any) => {
    setMessageInput((prevInput: any) => prevInput + emojiObject.icon);
  };

  return (
    <div>
      {messageData ?
        <div className="flex rounded bg-[#ECF3FF] h-[56px] rounded-t-lg px-5 items-center -mr-[8px] gap-2">
          <div className="w-[5px] h-[40px] bg-[#4D67FF] rounded">
          </div>
          <div className={`gap-0.5 flex font-medium ${isMedias ? "flex-row-reverse gap-2.5" : "flex-col"} flex-1 overflow-hidden `}>
            {!isFiles ? <p className="text-16-24 text-[#000]">
              {messageData?.name}
            </p> : null}
            <div className="max-w-[calc(100vw_-_50px)] lg:max-w-lg xxl:max-w-2xl text-ellipsis overflow-hidden whitespace-nowrap">
              {replyData(messageData?.content)}

            </div>
          </div>
          <div className="mr-0 ml-auto cursor-pointer " onClick={() => cancelReply()}>
            <Image src={IcXCircle.src} alt="" width={24} height={24} />
          </div>
          <div>
          </div>

        </div>
        : null}
      <div className="flex lg:flex-col items-start w-full px-5 py-3 lg:border-t lg:border-Neutral-Gray-4 lg:bg-[#F5F5F5] bg-white gap-2">
        <div className="flex order-2 lg:order-none flex-row w-full items-start space-x-2 pb-1 ">
          <TextareaAutosize
            className="w-full outline-none text-16-24 font-inter-400 resize-none border-none bg-white lg:bg-[#F5F5F5]"
            placeholder={`${t("IDS_WRITE_YOUR_MESS")}...`}
            minRows={isMobile ? 1 : 2}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.keyCode == 10 || event.keyCode == 13) {
                event.preventDefault();
                handleSendMessage();
              }
            }}
          />
          <Image className="cursor-pointer !w-[24px] h-[24px]" src={IcPaperPlaneRight.src} alt="" width={24} height={24} onClick={() => handleSendMessage()} />
        </div>

        <div className="flex flex-row justify-start space-x-2">
          <button className="flex relative cursor-pointer">
            <Image src={IcPaperClip.src} alt="file" width={24} height={24} className={"cursor-pointer w-[24px] h-[24px]"} />
            <input type="file" className={"absolute inset-0 opacity-0 cursor-pointer hover:file:cursor-pointer"} onChange={(e) => handleImportFile(e)} ref={fileRef} multiple />
          </button>
          <div ref={emojiRef} className="relative">
            <div onClick={handleChangeShowOrCloseListEmoji}>
              <Image src={IcSmiley.src} alt="" className="cursor-pointer !w-[24px] h-[24px]" width={24} height={24} />
            </div>
            {
              showEmoji ?
                <div className={` ${!showEmoji ? "hidden" : ""} absolute bottom-[110%] left-[50%]`}>
                  <div className="rounded w-[312px] min-h-[300px] bg-white p-4">
                    <div>
                      <TextField
                        // ref={searchRef}
                        value={searchEmoji}
                        margin="normal"
                        size="small"
                        required={false}
                        disabled={false}
                        fullWidth
                        placeholder="Tìm kiếm biểu tượng cảm xúc"
                        onChange={(e: any) => handleSearchIconEmoji(e)}
                        sx={{
                          mt: 0,
                          mb: 0,
                          "fieldset": {
                            border: "1px solid #0C0D1133 !important",
                            borderRadius: "16px"
                          },
                          "&:hover fieldset": {
                            border: "1px solid #0C0D1133 !important",
                            borderRadius: "16px"
                          },
                          ".Mui-disabled:hover fieldset": {
                            border: "1px solid #0C0D1133 !important",
                            borderRadius: "16px"
                          },
                        }}
                        className={`text-16-24 font-inter-400 flex-1`}
                        InputProps={{
                          startAdornment: <InputAdornment style={{ cursor: "pointer" }} position="start">
                            <IconButton
                              // aria-label="toggle password visibility"
                              // onClick={() => {
                              //   fetchSearch(selectedType, searchTerm).then(r => {
                              //   })
                              // }}
                              edge="start"
                            >
                              <Image src={IcSearch.src} alt="" className={"cursor-pointer w-[24px] h-[24px]"} width={24} height={24} />
                            </IconButton>
                          </InputAdornment>,

                        }}
                      />
                    </div>
                    <div className="text-14-20 font-inter-400 mt-2">{t("IDS_EMOJIS_PEOPLE")} </div>
                    <div className="gap-2 flex flex-wrap mt-1">
                      {
                        (listEmoji || []).map((it, idx) => {
                          return (
                            <div key={idx} className=" w-[24px] text-center text-24-28 cursor-pointer" onClick={() => onEmojiClick(it)}><span>{it.icon}</span></div>
                          );
                        })
                      }
                    </div>

                  </div>
                  <div className="mt-[-4px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="23" viewBox="0 0 19 23" fill="none">
                      <path d="M0 2V20.3408C0 22.2267 2.37092 23.0646 3.55588 21.5975L18.3696 3.25667C19.4261 1.94867 18.4951 0 16.8137 0H2C0.895431 0 0 0.895432 0 2Z" fill="white" />
                    </svg>
                  </div>
                </div>
                :
                null
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatInput;