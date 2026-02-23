import BookmarkSimple from "@mfc/assests/icons/BookmarkSimple.svg";
import Clock from "@mfc/assests/icons/Clock.svg";
import ClockPink from "@mfc/assests/icons/ClockPink.svg";
import ClockOrange from "@mfc/assests/icons/ClockOrange.svg";
import Note from "@mfc/assests/icons/Note.svg";
import NotePencil from "@mfc/assests/icons/NotePencil.svg";
import Trash from "@mfc/assests/icons/Trash.svg";
import { formatDateTime } from "@mfc/helpers/utils/calendar";
import Image from "next/image";
import { IEvent } from "@mfc/helpers/interfaces/event";
import { Divider } from "@mui/material";
import { format } from "date-fns";
import { LESSON_CATEGORY } from "@mfc/helpers/constants/constants";
import clsx from "clsx";
import { useTranslations } from "next-intl";

export interface IReminderProps {
  day?: Date;
  type: any;
  setType: any;
  open: any;
  setOpen: any;
  eventSelected: any;
  setEventSelected: any;
  eventList: Array<IEvent>;
}

export const ReminderMobile = ({
  day,
  setType,
  setOpen,
  setEventSelected,
  eventList,
}: IReminderProps) => {
  const eventListInDay = eventList.filter((event: IEvent) => {
    return (
      day &&
      format(new Date(event.startAt), "dd/MM/yyyy") ===
      format(day, "dd/MM/yyyy")
    );
  });
  const t = useTranslations();
  return (
    <>
      {eventListInDay.length ? (
        <div className="">
          <Divider className="!mb-4" />
          <div className="flex md:hidden flex-row flex-wrap gap-2 mx-2 text-12-16">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sec-2"></div>
              <p>{t("IDS_COURSE_DURATION")} </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#05B555]"></div>
              <p>{t("IDS_GRADING_DEADLINE")} </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondaryV3"></div>
              <p>{t("IDS_PERSONAL_EVENTS")}</p>
            </div>
          </div>
        </div>
      ) : null}
      <div className="px-2 block md:hidden">
        {eventListInDay?.map((data: IEvent, index: number) => {
          const isReminder = data.category === LESSON_CATEGORY.REMINDER;
          const isLesson = data.category === LESSON_CATEGORY.LESSON;
          const isDeadline = data.category === LESSON_CATEGORY.SUBMISSION_EVALUATION;
          return (
            <div key={index} className="py-4 border-b-[1px] border-[#F5F5F5]">
              <div
                className={`text-14-20 ${isReminder
                  ? "border-secondaryV3"
                  : isLesson
                    ? "border-[#0085FF]"
                    : "border-[#05B555]"
                  } border-l-2 border-solid pl-3`}
              >
                <div className="flex justify-between items-center">
                  <p
                    className={clsx(
                      `font-inter-500 break-word`,
                      isReminder ? "text-secondaryV3" : isLesson ? "text-[#0085FF]" : "text-[#05B555]"
                    )}
                    title={data.name}
                  >
                    {data.name}
                  </p>
                  {isReminder && (
                    <div className="flex">
                      <div
                        onClick={() => {
                          setOpen(true);
                          setType("edit");
                          setEventSelected(data);
                        }}
                        className="w-10 h-10 flex justify-center items-center"
                      >
                        <Image
                          alt=""
                          src={NotePencil.src}
                          width={16}
                          height={16}
                        />
                      </div>
                      <div
                        onClick={() => {
                          setOpen(true);
                          setType("delete");
                          setEventSelected(data);
                        }}
                        className="w-10 h-10 flex justify-center items-center"
                      >
                        <Image alt="" src={Trash.src} width={16} height={16} />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-1">
                  <Image
                    alt=""
                    src={
                      isReminder
                        ? ClockPink.src
                        : isLesson
                          ? Clock.src
                          : ClockOrange.src
                    }
                    width={16}
                    height={16}
                  />
                  <p>{isDeadline ? 'Hạn chấm' : 'Thời gian'}:&nbsp;{formatDateTime(data.startAt)}</p>
                </div>
                {isLesson && (
                  <div className="flex gap-1 items-start">
                    <Image
                      alt=""
                      src={BookmarkSimple.src}
                      width={16}
                      height={16}
                    />
                    <p>
                      {t("IDS_SESSIONS")} {data.refData?.lesson?.index}/
                      {data.refData?.clazz?.numLessons} {t("IDS_SESSIONS_SHORT")}
                    </p>
                  </div>
                )}
                {isReminder && (
                  <div className="flex gap-1 items-start">
                    <Image alt="" src={Note.src} width={16} height={16} />
                    <p>{data.description}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
