import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import SignatureZoom from "@mfc/components/join-zoom/SignatureZoom";
import { TIME_BEFORE_GO_TO_CLASS } from "@mfc/helpers/constants/constants";
import { IMyCoursesDetail } from "@mfc/helpers/interfaces/my-courses";
import { convertDayOfWeek } from "@mfc/helpers/utils/chat";
import moment from "moment/moment";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useState } from "react";

interface Props {
  coursesDetail: IMyCoursesDetail;
}

const RenderLessonInfo: React.FC<Props> = ({ coursesDetail }) => {
  const [isOpen, setIsOpen] = useState(true);
  const t = useTranslations();
  const renderSchedule = (data: any) => {
    const cutTime = (time: string) => {
      const splitTime = time.split(":");
      return [splitTime[0], splitTime[1]].join(":");
    };
    return `${convertDayOfWeek(data.dayOfWeek)}, ${cutTime(
      data.startTime
    )} - ${cutTime(data.endTime)}`;
  };

  const canJoinClass = () => {
    const upcomingLesson = coursesDetail?.upcomingLesson;
    if (upcomingLesson) {
      const dateFrom = new Date(upcomingLesson.workingFrom);
      const dateTo = new Date(upcomingLesson.workingTo);
      const now = new Date();
      return (
        now.getTime() >= dateFrom.getTime() - TIME_BEFORE_GO_TO_CLASS &&
        now.getTime() <= dateTo.getTime()
      );
    }
    return false;
  };

  return (
    <div>
      <div className="w-full flex items-center justify-between mb-[8px]">
        <h4 className={"font-inter-700 text-20-28"}>
          {t("IDS_CLASS_INFO")}{" "}
        </h4>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between"
        >
          <Image
            src={IcCaretDown.src}
            width={24}
            height={24}
            alt=""
            style={{
              transform: `rotate(${isOpen ? 180 : 0}deg)`,
              transition: "transform 0.2s ease-out",
            }}
            className="cursor-pointer"
          />
        </button>
      </div>
      <div
        style={{
          maxHeight: isOpen ? "1000px" : "0",
          opacity: isOpen ? 1 : 0,
          transition: "all 0.2s ease-out",
          overflow: "hidden",
        }}
        className={"w-full flex flex-col lg:flex-row gap-[16px] lg:gap-[8px]"}
      >
        <div className={"flex-1 flex flex-col lg:flex-row gap-[8px]"}>
          <div className={"w-full lg:w-1/4"}>
            <p className={"font-inter-400 text-14-20 text-neutral-45"}>
              {t("IDS_CLASS_TIME")}:
            </p>
            <p className={"font-inter-500 text-14-20"}>
              {moment(coursesDetail?.startDate, "YYYY-MM-DD").format(
                "DD/MM/YYYY"
              )}{" "}
              -{" "}
              {moment(coursesDetail?.endDate, "YYYY-MM-DD").format(
                "DD/MM/YYYY"
              )}
            </p>
          </div>
          <div className={"w-full lg:w-1/2 flex flex-col gap-[4px]"}>
            <div className={"font-inter-400 text-14-20 text-neutral-45"}>
              {t("IDS_CLASS_SCHEDULE")}:
            </div>
            <div className={"flex  flex-wrap w-full gap-[4px]"}>
              {Array.isArray(coursesDetail?.schedules) &&
                coursesDetail.schedules.length > 0 && (
                  <>
                    {coursesDetail.schedules.map((item) => {
                      return (
                        <div
                          key={item.dayOfWeek}
                          className={
                            "px-[8px] py-[2px] rounded-[4px] bg-[#EDEEF0] min-w-[119px] font-inter-500 text-14-20"
                          }
                        >
                          {renderSchedule(item)}
                        </div>
                      );
                    })}
                  </>
                )}
            </div>
          </div>
          <div className={"w-full lg:w-1/4"}>
            <div className={"font-inter-400 text-14-20 text-neutral-45"}>
              {t("IDS_PROGRESS")}:
            </div>
            <div className={""}>
              <span
                className={
                  "font-inter-700 text-16-24 tracking-[0.2px] text-blueBorder"
                }
              >
                {coursesDetail.progress?.current}/
                {coursesDetail.progress?.total}
              </span>
              &nbsp;
              <span
                className={
                  "font-inter-400 text-14-20 tracking-[0.2px] text-black"
                }
              >
                {t("IDS_LESSONS")}
              </span>
            </div>
          </div>
        </div>

        <div className={""}>
          <SignatureZoom
            className="flex flex-col md:justify-center md:items-center justify-center items-end"
            item={coursesDetail?.upcomingLesson}
            type="lesson"
            disabled={!canJoinClass()}
          >
            <BasicButton
              variant={"contained"}
              color={"secondary"}
              size={"md"}
              disabled={!canJoinClass()}
            >
              {t("IDS_JOIN_CLASS")}
            </BasicButton>
          </SignatureZoom>
        </div>
      </div>
    </div>
  );
};

export default RenderLessonInfo;
