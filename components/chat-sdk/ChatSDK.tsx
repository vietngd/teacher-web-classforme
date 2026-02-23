import { isEmpty } from "@mfc/helpers/utils/common";
import { useAppSelector } from "@mfc/redux/hooks";
import Image from "next/image";
import { useEffect, useState } from "react";

const ChatSDK = () => {
  const { profile } = useAppSelector((state) => state.common);
  const [isShowChat, setShowChat] = useState<boolean>(false)

  useEffect(() => {
    setShowChat(!isEmpty(profile))
  }, [profile])
  const handleClick = () => {

  }
  if (!isShowChat) return <></>
  return (
    <div className="fixed w-[50px] h-[50px] z-[100] bottom-10 right-10 cursor-pointer">
      {/* <button onClick={() => {
        if (window) (window as any)?.openChatSDK()
      }}>
        open
      </button>
      <button onClick={() => {
        if (window) (window as any)?.closeChatSDK()
      }}>
        close
      </button> */}
      <Image
        src="https://storage.googleapis.com/mfc-public/icons/chat-sdk/ic_chat.svg"
        alt=""
        width={50}
        height={50}
        onClick={() => {
          if (window) (window as any)?.openChatSDK()
        }}
      />
    </div>
  );
}
export default ChatSDK