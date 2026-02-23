import IcBookmark from "@mfc/assests/icons/chat/ic_bookmark.svg";
import IcClockBlue from "@mfc/assests/icons/chat/ic_clock.svg";
import icRepeat from "@mfc/assests/icons/chat/ic_repeat.svg";
import icCalendar from "@mfc/assests/icons/chat/ic_calendar.svg";
import icCircleCheck from "@mfc/assests/icons/chat/icCircleCheck.svg";
// import icTarget from '@mfc/assests/icons/chat/ic_target.svg'
import Image from "next/image";
import React, { useState } from "react";
import { DayInLesson, Lesson } from "@mfc/helpers/interfaces/chat";
import { FeedbackPopup } from "../common/lesson/FeedbackPopup";
import moment from "moment/moment";
import { convertVietnamese } from "@mfc/helpers/utils/chat";
import { isEmpty } from "@mfc/helpers/utils/common";
import { GROUP_TYPES } from "@mfc/helpers/constants/constants";
import { router } from "next/client";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import { Tooltip } from "@mui/material";

export interface IClassInformationProps {
  isFinished: boolean;
  data: Lesson;
  onReloadRightPanel: Function;
  groupSelected: any;
}

const ClassInformation = (props: IClassInformationProps) => {
  const t = useTranslations();
  const { isFinished, data, onReloadRightPanel, groupSelected } = props;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  let type = groupSelected?.type;

  const convertHour = (time: string) => {
    let arrays = time.split(":");
    return arrays[0] + ":" + arrays[1];
  };

  const convertTime = (time: any) => {
    if (time && typeof time === "string") {
      const date = moment(time);
      return date.format("DD/MM/YYYY");
    }
    return "";
  };

  const onViewDetailStudent = () => {
    const studentItem = groupSelected?.members.find((el: any) =>
      el.refId.includes("ST")
    ); // khánh bảo vậy CFMS-4672
    if (studentItem) {
      router.push(
        `/account/my-courses/student/${studentItem.refId.replace("ST", "")}`
      );
    }
  };
  const isShowFeedbackButton =
    !isFinished &&
    !data?.hasCommentRateLesson &&
    !isEmpty(data.lessonId) &&
    // ((!isFinished && !data?.hasCommentRateLesson && !isEmpty(data.lessonId)) ||
    //   (isFinished && !data?.hasCommentRateClass)) &&
    // data.totalLessons != data.completedLessons &&
    type == GROUP_TYPES.ROOM;

  return (
    <div className="flex flex-col w-full justify-start">
      <FeedbackPopup
        lesson={data}
        type={!isFinished ? "lesson" : "class"}
        open={open}
        setOpen={setOpen}
        onSuccessCallback={() => onReloadRightPanel()}
      />
      <span
        className="text-16-24 font-inter-700 text-primary cursor-pointer"
        onClick={() => {
          if (data?.classId)
            router.push(`/account/my-courses/${data?.classId}`);
        }}
      >
        {data.name}
      </span>
      <div className="flex flex-col w-full space-y-2 mt-3 mb-2">
        <div className="flex flex-row items-start">
          <Image
            src={IcBookmark.src}
            alt=""
            width={24}
            height={24}
            className="mr-2"
          />
          <span className="text-16-24 font-inter-400">
            {t("IDS_TOPIC_CAP")}: {data?.category?.name}
          </span>
        </div>
        {!isFinished ? (
          <div className="flex flex-row items-start">
            <Image
              src={IcClockBlue.src}
              alt=""
              width={24}
              height={24}
              className="mr-2"
              title="Lịch học"
            />
            <div className="flex flex-col items-start">
              <span className="text-16-24 font-inter-400">Lịch học</span>
              {data.days &&
                data.days.length &&
                data.days.map((item: DayInLesson, index: number) => {
                  return (
                    <div
                      key={index}
                      className={"flex flex-row items-center gap-2"}
                    >
                      <span className="text-16-24 font-inter-400">
                        {t(convertVietnamese(item?.dayOfWeek ?? ""))},{" "}
                        {convertHour(item?.startTime)} –{" "}
                        {convertHour(item?.endTime)}
                      </span>
                      <Tooltip
                        title="Lặp lại hàng tuần"
                        arrow
                        componentsProps={{
                          tooltip: {
                            sx: {
                              bgcolor: "white",
                              color: "black",
                              "& .MuiTooltip-arrow": {
                                color: "white",
                              },
                            },
                          },
                        }}
                      >
                        <Image
                          src={icRepeat.src}
                          alt=""
                          width={24}
                          height={24}
                        />
                      </Tooltip>
                    </div>
                  );
                })}
            </div>
          </div>
        ) : (
          <div className="flex flex-row items-center">
            <Image
              src={icCalendar.src}
              alt=""
              width={24}
              height={24}
              className="mr-2"
            />
            <span className="text-16-24 font-inter-400">{`${t(
              "IDS_END"
            )}: ${convertTime(data?.endDate)}`}</span>
          </div>
        )}
        <div className="flex flex-row items-center">
          <Image
            src={icCircleCheck.src}
            alt=""
            width={24}
            height={24}
            className="mr-2"
          />
          <span className="text-16-24 font-inter-400">
            {`${t("IDS_COMPLETE")}: ${data?.completedLessons}/${
              data?.totalLessons
            } ${t("IDS_SESSIONS_SHORT")}`}
          </span>
        </div>
      </div>

      {/*---------------Show link to kết quả học tập khi type = P2P--------*/}
      {type == GROUP_TYPES.P2P ? (
        <span
          onClick={onViewDetailStudent}
          className={
            "text-[#4D67FF] font-inter-500 text-16-24 decoration-1 underline underline-offset-4 cursor-pointer"
          }
        >
          {t("IDS_STUDY_PROGRESS")}
        </span>
      ) : null}

      {/*----------------------Show button đánh giá-----------------------*/}
      {/* {isShowFeedbackButton ? (
        <div
          onClick={() => {
            setOpen(true)
          }}
          className="flex justify-center items-center w-full px-4 py-2 rounded bg-button-primary"
        >
          <span className="text-16-24 text-white font-inter-500 hover:cursor-pointer">{t('IDS_SUBMIT_FEEDBACK')}</span>
        </div>
      ) : null} */}
    </div>
  );
};

export default ClassInformation;
