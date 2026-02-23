import {
  checkToday,
  checkTomorow,
  formattedTime,
} from "@mfc/helpers/utils/calendar";
import Image from "next/image";
import * as React from "react";
import PlayCircle from "@mfc/assests/icons/PlayCircle.svg";
import PlayCircleDisabled from "@mfc/assests/icons/PlayCircleDisabled.svg";
import { UpcomingLessons } from "@mfc/helpers/interfaces/overview";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import { TIME_BEFORE_GO_TO_CLASS } from "@mfc/helpers/constants/constants";
import { TooltipCommon } from "../common/tooltip/TooltipCommon";
import SignatureZoom from "@mfc/components/join-zoom/SignatureZoom";
import { useTranslations } from "next-intl";

export interface ILessonProps {
  lesson: UpcomingLessons;
}

export function LessonReminder({ lesson }: ILessonProps) {
  const t = useTranslations()
  const dateFrom = new Date(lesson.startAt);
  const dateTo = new Date(lesson.endAt);
  const isToday = checkToday(dateFrom);
  const isTommorow = checkTomorow(dateFrom);
  const now = new Date();

  const isEnable =
    now.getTime() >= dateFrom.getTime() - TIME_BEFORE_GO_TO_CLASS &&
    now.getTime() <= dateTo.getTime();

  const [openModal, setOpenModal] = React.useState<any>({ open: false });
  const handleClose = (e: any) => {
    e.stopPropagation();
    setOpenModal({ open: false });
  };

  return (
    <>
      {/*Show popup vao lop hoc*/}
      <BasicDialog
        open={openModal?.open}
        handleClose={handleClose}
        {...openModal}
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "100%",
              // maxWidth: "479px !important",
            },
          },
        }}
        showCloseIcon
      />

      {/*Component UpcomingLessons*/}
      <div
        className={`flex bg-white md:gap-5 rounded-lg p-2 md:py-2 md:px-5 justify-between`}
      >
        <div className={`flex gap-2 md:gap-10`}>
          <div className="flex flex-col gap-1 justify-center items-center flex-shrink-0">
            <p className="text-center font-inter-700 md:text-20-28 text-16-24 text-secondaryV3 w-[92px]">
              {t('IDS_MONTH')} {dateFrom.getMonth() + 1}
            </p>
            <p className="text-center text-12-16 md:text-16-24 font-inter-500">
              {dateFrom.getDate()}
            </p>
            {/*Show time when responsive mobile*/}
            <div className="text-12-16 md:text-14-20 text-gray-5c5c5c md:hidden font-inter-500 flex gap-1">
              <span>
                {formattedTime(dateFrom)} - {formattedTime(dateTo)}
              </span>
            </div>
          </div>

          {/*Show time when responsive desktop*/}
          <div
            className={`md:flex flex-col hidden items-center flex-shrink-0 gap-1 w-[94px] ${isToday || isTommorow ? "justify-center" : "justify-end"
              }`}
          >
            {isToday ? (
              <span className="text-button-primary font-inter-500 md:px-2 px-1 py-[2px] text-14-20 rounded bg-[#DFF6E4]">
                {t('IDS_TODAY')?.toUpperCase()}
              </span>
            ) : isTommorow ? (
              <span className="text-button-primary font-inter-500 md:px-2 px-1 py-[2px] text-14-20 rounded bg-[#DFF6E4]">
                {t('IDS_TOMORROW')?.toUpperCase()}
              </span>
            ) : (
              <></>
            )}
            <p className="text-12-16 md:text-14-20 text-[#5C5C5C] font-inter-500">
              {formattedTime(dateFrom)} - {formattedTime(dateTo)}
            </p>
          </div>

          {/*Show name lesson in desktop*/}
          <div
            className={`hidden flex-1 md:flex md:items-center overflow-hidden ${isTommorow ? "col-span-2" : ""
              }`}
          >
            <TooltipCommon fontBold="font-inter-500" lesson={lesson} />
          </div>

          {/*Name and status khoá học mobile*/}
          <div className="md:hidden flex flex-1 flex-col justify-center gap-1">
            <p
              className={`font-inter-500 text-14-20 md:text-16-24 line-clamp-2 text-primary`}
            >
              {lesson.name}
            </p>
            <div className="flex">
              {isToday ? (
                <span className="text-button-primary font-inter-500 px-1 py-[2px] text-12-16 rounded bg-[#DFF6E4]">
                  {t('IDS_TODAY')?.toUpperCase()}
                </span>
              ) : isTommorow ? (
                <span className="text-button-primary font-inter-500 px-1 py-[2px] text-12-16 rounded bg-[#DFF6E4]">
                  {t('IDS_TOMORROW')?.toUpperCase()}
                </span>
              ) : (
                <></>
              )}
            </div>
          </div>
        </div>

        {/*ACTION vao lop hoc*/}
        <SignatureZoom
          className="flex flex-col md:justify-center md:items-center justify-center items-center flex-shrink-0"
          item={lesson?.refData?.lesson}
          disabled={!isEnable}
          type="lesson"
        >
          <p
            className={`font-inter-700 flex gap-2 text-16-24 ${isEnable ? "text-primary" : "text-[#888]"
              }`}
          >
            <span className={`hidden md:block`}>
              {lesson?.refData?.clazz?.type === "PRIVATE_CLASS" ?
                t('IDS_JOIN_CLASS') :
                t('IDS_JOIN_EVENT')
              }
            </span>
            {isEnable ? (
              <Image width={24} height={24} src={PlayCircle.src} alt="" />
            ) : (
              <Image
                width={24}
                height={24}
                src={PlayCircleDisabled.src}
                alt=""
              />
            )}
          </p>
        </SignatureZoom>
      </div>
    </>
  );
}
