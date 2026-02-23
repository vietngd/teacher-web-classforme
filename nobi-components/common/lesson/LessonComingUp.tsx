import ClockGray from "@mfc/assests/icons/ClockGray.svg";
import PlayCircle from "@mfc/assests/icons/PlayCircle.svg";
import PlayCircleDisabled from "@mfc/assests/icons/PlayCircleDisabled.svg";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import SignatureZoom from "@mfc/components/join-zoom/SignatureZoom";
import { LESSON_CATEGORY, TIME_BEFORE_GO_TO_CLASS } from "@mfc/helpers/constants/constants";
import { IEvent } from "@mfc/helpers/interfaces/event";
import {
  checkToday,
  checkTomorow,
  formattedTime,
} from "@mfc/helpers/utils/calendar";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import clsx from "clsx";
import Image from "next/image";
import { useRouter } from "next/router";
import * as React from "react";
import { TooltipCommon } from "../tooltip/TooltipCommon";
import { useTranslations } from "next-intl";

export interface ILessonProps {
  lesson: IEvent;
}

export function LessonComingUp({ lesson }: ILessonProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const dateFrom = new Date(lesson.startAt);
  const dateTo = new Date(lesson.endAt);
  const isToday = checkToday(dateFrom);
  const isTommorow = checkTomorow(dateFrom);
  const now = new Date();
  const t = useTranslations();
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
      <div>
        <div className="bg-[#ECF3FF] rounded-[4px_4px_0_0] px-2 py-1 flex flex-col md:hidden">
          <p className="text-10-16 text-[#6D6D6D] font-inter-400">
            {lesson?.refData?.clazz?.type === "PRIVATE_CLASS" ? "Lớp học" : "Sự kiện"}
          </p>
          <p className="text-14-20 text-black font-inter-500 one-line-text">
            {lesson?.refData?.clazz?.name}
          </p>
        </div>
        <div
          className={`flex bg-white gap-2 md:gap-5 rounded-[0_0_4px_4px] md:rounded-lg px-2 py-1 md:py-2 md:px-5`}
        >
          <div className="flex flex-col gap-1 justify-center items-center flex-shrink-0 w-[92px]">
            <p className="text-center font-inter-700 md:text-20-28 text-16-24 text-secondaryV3">
              {t("IDS_MONTH")} {dateFrom.getMonth() + 1}
            </p>
            <p className="text-center text-12-16 md:text-16-24 font-inter-500">
              {dateFrom.getDate()}
            </p>
            {/*Show time when responsive mobile*/}
            {lesson.category == LESSON_CATEGORY.LESSON ? (
              <span className="text-12-16 md:text-14-20 text-gray-5c5c5c md:hidden font-inter-500 flex gap-1">
                {formattedTime(dateFrom)} - {formattedTime(dateTo)}
              </span>
            ) : (
              <div className="flex gap-1 md:hidden">
                <Image width={16} height={16} src={ClockGray.src} alt="" />
                <p className="text-12-16 md:text-14-20 text-gray-5c5c5cfont-inter-500  whitespace-nowrap">
                  {formattedTime(dateFrom)}
                </p>
              </div>
            )}
          </div>

          {/*Show time when responsive desktop*/}
          <div
            className={`md:flex flex-col hidden items-center w-[100px] gap-1 flex-shrink-0 justify-center`}
          >
            {isToday ? (
              <span className="text-button-primary font-inter-500 md:px-2 px-1 py-[2px] text-14-16 rounded bg-[#DFF6E4]">
                {t("IDS_TODAY")}
              </span>
            ) : isTommorow ? (
              <span className="text-button-primary font-inter-500 md:px-2 px-1 py-[2px] text-14-16 rounded bg-[#DFF6E4]">
                {t("IDS_TOMORROW")}
              </span>
            ) : (
              <></>
            )}
            {lesson.category == LESSON_CATEGORY.LESSON ? (
              <p className="text-12-16 md:text-14-20 text-[#5C5C5C] font-inter-500">
                {formattedTime(dateFrom)} - {formattedTime(dateTo)}
              </p>
            ) : (
              <div className="flex gap-1">
                <Image width={16} height={16} src={ClockGray.src} alt="" />
                <p className="text-14-20 md:text-14-20 text-gray-5c5c5c font-inter-500 whitespace-nowrap">
                  {formattedTime(dateFrom)}
                </p>
              </div>
            )}
          </div>

          {/*Show name lesson in desktop*/}
          <div
            className={`hidden md:flex flex-col justify-center flex-1 overflow-hidden ${isTommorow ? "col-span-2" : ""
              }`}
          // className="bg-[#ECF3FF] rounded-[4px_4px_0_0] px-2 py-1 flex flex-col"
          >
            <p className="text-10-16 text-[#6D6D6D] font-inter-400 mb-1">
              {lesson?.refData?.clazz?.type === "PRIVATE_CLASS" ? t('IDS_CLASS') : t('IDS_CLASS')}
            </p>
            <TooltipCommon lesson={lesson} />
          </div>

          {/*Name and status khoá học mobile*/}
          <div className="md:hidden w-[30%] flex flex-1 flex-col justify-center gap-1">
            <p
              className={clsx(
                `${isToday || isTommorow ? "line-clamp-1 one-line-text" : "line-clamp-2"}`,
                `text-14-20 md:text-16-24 text-primary font-inter-500`
              )}
            >
              <TooltipCommon lesson={lesson} fontBold="!text-14-20 md:!text-16-24" />
            </p>
            <div className="flex">
              {isToday ? (
                <span className="text-button-primary font-inter-500 px-1 py-[2px] md:text-14-16 text-12-16 rounded bg-[#DFF6E4]">
                  {t("IDS_TODAY")}
                </span>
              ) : isTommorow ? (
                <span className="text-button-primary font-inter-500 px-1 py-[2px] md:text-14-16 text-12-16 rounded bg-[#DFF6E4]">
                  {t("IDS_TOMORROW")}
                </span>
              ) : (
                <></>
              )}
            </div>
          </div>

          {/*ACTION vao lop hoc*/}
          <SignatureZoom
            className="flex flex-col md:justify-center md:items-center justify-center items-end"
            item={lesson?.refData?.lesson}
            type="lesson"
            disabled={!isEnable}
          >
            <p
              className={`font-inter-700 flex gap-2 text-16-24 ${isEnable ? "text-primary" : "text-[#888]"
                }`}
            >
              <span className={`hidden md:block`}>{lesson?.refData?.clazz?.type === "PRIVATE_CLASS" ? t('IDS_JOIN_CLASS') : t('IDS_JOIN_EVENT')}</span>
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
      </div>
    </>
  );
}
