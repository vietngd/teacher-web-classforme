import React, { useMemo, useState } from "react";
import { LastMsg } from "@mfc/helpers/interfaces/chat";
import { isEmpty } from "@mfc/helpers/utils/common";
import { renderDate } from "@mfc/helpers/utils/chat";
import moment from "moment/moment";
import MessageItem from "@mfc/nobi-components/chat/MessageItem";
// import { Virtuoso } from "react-virtuoso";
import { START_INDEX } from "@mfc/helpers/constants/constants";
import MessageEmpty from "./MessageEmpty";
// import { checkToday } from "@mfc/helpers/utils/calendar";

interface ChatContentProps {
  messages: Array<LastMsg>;
  onReaction: Function;
  listMessageRef: any;
  scrollToBottomMessageRef: any;
  onReply: Function;
  chatType: string;
  setGroupSelected: Function;
}

const ChatContent = ({ messages, onReaction, listMessageRef, scrollToBottomMessageRef, onReply, chatType, setGroupSelected }: ChatContentProps) => {
  // START_INDEX starting value is the max value, makes figuring out the index in the messages array easier
  const [firstItemIndex, setFirstItemIndex] = useState(START_INDEX - messages.length);

  // keep a copy of messages so I can set the next first item index before new messages set
  const internalMessages = useMemo(() => {
    const nextFirstItemIndex = START_INDEX - messages.length;
    setFirstItemIndex(nextFirstItemIndex);
    return messages;
  }, [messages]);

  const isDifferentDates = (timestamp1: any, timestamp2: any) => {
    const date1 = moment.unix(timestamp1).startOf("day");
    const date2 = moment.unix(timestamp2).startOf("day");
    return !date1.isSame(date2);
  };

  return (

    <div className="flex flex-1 flex-col-reverse px-5 mt-2 overflow-auto hidden-scroll-bar">
      <div ref={listMessageRef} className="flex flex-1 flex-col-reverse lg:gap-4 gap-2 pb-[60px] overflow-auto hidden-scroll-bar">
        {isEmpty(messages) ? (
          <MessageEmpty />
        ) : (
          (messages ?? []).map((rowData: LastMsg, index: number) => {
            return (
              <div key={index} className="flex flex-col lg:gap-4 gap-2">
                {isDifferentDates(rowData?.createdAt, messages?.[index + 1]?.createdAt) && (
                  <div className="flex items-center justify-center ">
                    <div className={"inline-block text-14-20 text-center px-2 bg-[#F5F5F5] rounded-3xl text-[#888888]"}>
                      {renderDate(rowData?.createdAt, true)}
                    </div>
                  </div>
                )}
                <div className="message-item">
                  <MessageItem
                    setGroupSelected={setGroupSelected}
                    key={index}
                    message={rowData}
                    onReaction={onReaction}
                    onReply={onReply}
                    chatType={chatType}
                  />
                </div>
              </div>
            )
          })

          // <Virtuoso
          //   ref={listMessageRef}
          //   initialTopMostItemIndex={messages.length - 1}
          //   // firstItemIndex={Math.max(0, firstItemIndex)}
          //   itemContent={itemContent}
          //   data={messages}
          //   startReached={startReached}
          //   followOutput={followOutput}
          //   // followOutput={'auto'}
          //   style={{ flex: "1 1 auto", overscrollBehavior: "contain" }}
          //   className="hidden-scroll-bar"
          // />
        )}
      </div>

      <div ref={scrollToBottomMessageRef}></div>
    </div>
  )
}
export default ChatContent;