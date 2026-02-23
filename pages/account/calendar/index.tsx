import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import CaretRightBlack from "@mfc/assests/icons/CaretRightBlack.svg";
import Plus from "@mfc/assests/icons/Plus.svg";
import {
  DateTimeFormat,
  LESSON_CATEGORY,
  MenuSettings,
  daysOfWeek,
} from "@mfc/helpers/constants/constants";
import { IEvent } from "@mfc/helpers/interfaces/event";
// import { checkToday, checkTomorow } from "@mfc/helpers/utils/calendar";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { CalendarGrid } from "@mfc/nobi-components/common/calendar/CalendarGrid";
import { ReminderMobile } from "@mfc/nobi-components/common/calendar/ReminderMobile";
import { PopupEvent } from "@mfc/nobi-components/common/events/PopupEvent";
import { Lesson } from "@mfc/nobi-components/common/lesson/Lesson";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { useGetListEvent } from "@mfc/nobi-hooks/events/useGetListEvent";
// import { useGetUpcomingLesson } from "@mfc/nobi-hooks/lessons/useGetUpcomingLesson";
// import { Divider } from "@mui/material";
import * as dateFns from "date-fns";
import { addDays, format, parseISO } from "date-fns";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Calendar() {
  const [requestGetListEvent] = useGetListEvent();
  const [requestLessonEvents] = useGetListEvent();
  const [requestReminderEvents] = useGetListEvent();
  const t = useTranslations();
  const [loading, setLoading] = useState<boolean>(true);
  const [open, setOpen] = useState(false);
  const [eventSelected, setEventSelected] = useState<IEvent | undefined>();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [fetchData, setFetchData] = useState(false);
  const [selectedDay, setSelectedDay] = useState<Date>();
  const [type, setType] = useState<"create" | "edit" | "delete">("create");
  const [comingUpLessons, setComingUpLessons] = useState<Array<IEvent>>([]);
  const [todoNow, setTodoNow] = useState<Array<IEvent>>([]);
  const [eventList, setEventList] = useState<Array<IEvent>>([]);
  // Get List Lesson
  const firstDay = dateFns.startOfMonth(currentDate);
  const lastDay = dateFns.lastDayOfMonth(currentDate);
  const startDate = dateFns.startOfWeek(firstDay, { weekStartsOn: 1 });
  const endDate = dateFns.lastDayOfWeek(lastDay, { weekStartsOn: 1 });
  const totalDate = dateFns.eachDayOfInterval({
    start: startDate,
    end: endDate,
  });
  const calendarGridDayObjects = totalDate.map((date) => {
    return {
      dayOfMonth: dateFns.getDate(date),
      dateString: format(date, DateTimeFormat.YEAR_MONTH_DAY),
      isCurrentMonth: dateFns.isSameMonth(date, currentDate),
    };
  });

  // Get List Event
  const from = calendarGridDayObjects[0]?.dateString;
  const to =
    calendarGridDayObjects[calendarGridDayObjects.length - 1]?.dateString;
  const newEventList = [...eventList]?.map((x: any) => {
    const y = format(parseISO(x.startAt), DateTimeFormat.YEAR_MONTH_DAY);
    return { ...x, dateString: y };
  });

  const onClickAddButton = () => {
    setOpen(true);
    setType("create");
    setEventSelected(undefined);
  };
  const handleNextMonth = () => {
    setCurrentDate(dateFns.addMonths(currentDate, 1));
  };

  const handlePrevMonth = () => {
    setCurrentDate(dateFns.subMonths(currentDate, 1));
  };

  const newCalendars = [...calendarGridDayObjects].map(
    (day: {
      dayOfMonth: number;
      dateString: string;
      isCurrentMonth: boolean;
    }) => {
      return {
        ...day,
        eventList: newEventList.filter(
          (event: any) => event.dateString === day.dateString
        ),
      };
    }
  );

  // Get Event Calendar Mine
  useEffect(() => {
    requestGetListEvent(
      {
        from,
        to,
        category: `${LESSON_CATEGORY.REMINDER},${LESSON_CATEGORY.SUBMISSION_EVALUATION},${LESSON_CATEGORY?.LESSON}`,
      },
      setLoading,
      (response: any) => {
        setEventList(response?.events as IEvent[]);
      },
      () => {}
    ).then((r) => {});
    requestLessonEvents(
      {
        category: LESSON_CATEGORY.LESSON,
        from: format(new Date(), "yyyy-MM-dd"),
        to: format(addDays(new Date(), 1), "yyyy-MM-dd"),
      },
      setLoading,
      (res: any) => {
        setComingUpLessons(res.events);
      },
      () => {}
    ).then((r) => {});
    requestReminderEvents(
      {
        from: format(new Date(), "yyyy-MM-dd"),
        to: format(addDays(new Date(), 1), "yyyy-MM-dd"),
        category: `${LESSON_CATEGORY.REMINDER},${LESSON_CATEGORY.SUBMISSION_EVALUATION}`,
      },
      setLoading,
      (res: any) => {
        setTodoNow(res.events);
      },
      () => {}
    ).then((r) => {});
  }, [fetchData, from, to]);
  return (
    <MainLayout hiddenLeftMenu noBg menuSettings={MenuSettings}>
      {open && (
        <PopupEvent
          setOpen={setOpen}
          open={open}
          type={type}
          setFetchData={setFetchData}
          event={eventSelected as IEvent}
          date={selectedDay}
        />
      )}

      <Lesson comingUpLessons={comingUpLessons || []} todoNow={todoNow || []} />
      <div className="mb-3 md:flex justify-between">
        <div className="flex justify-between items-center">
          <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
            {t("IDS_SCHEDULE")}
          </p>
          <div className="md:hidden">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              size="s"
              icon={<Image src={Plus.src} alt="" width={24} height={24} />}
              disabled={false}
              onClick={onClickAddButton}
              title="Thêm sự kiện"
              buttonType="secondary"
              height="h-[36px]"
            />
          </div>
        </div>
        <div className="hidden md:flex flex-row gap-3 md:text-14-20 ">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-sec-2"></div>
            <p>{t("IDS_COURSE_DURATION")}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#05B555]"></div>
            <p>{t("IDS_GRADING_DEADLINE")}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondaryV3"></div>
            <p>{t("IDS_PERSONAL_EVENTS")}</p>
          </div>
        </div>
      </div>
      <div className="flex bg-white flex-row justify-center">
        <div className="w-full">
          <div className="flex bg-white relative md:justify-center md:items-center justify-between flex-row md:p-5 px-1 py-2">
            <button onClick={handlePrevMonth}>
              <Image width={24} height={24} src={CaretLeft.src} alt="" />
            </button>
            <div className="flex gap-3 mx-6 items-center">
              <span className="md:mr-[5px] mr-2 text-16-24 font-inter-700 md:text-24-32">{`${t(
                "IDS_MONTH"
              )} ${dateFns.getMonth(currentDate) + 1}`}</span>
              <span className="font-inter-500 md:text-24-36 text-16-24">
                {`${t("IDS_YEAR")} ${dateFns.getYear(currentDate)}`}
              </span>
            </div>
            <button onClick={handleNextMonth}>
              <Image src={CaretRightBlack.src} alt="" width={24} height={24} />
            </button>
            <div className="absolute right-5 hidden md:block">
              <ButtonCommon
                bgOnHover="#FD7D9E"
                size="s"
                icon={<Image src={Plus.src} alt="" width={24} height={24} />}
                disabled={false}
                onClick={onClickAddButton}
                title={t("IDS_ADD_EVENT")}
                buttonType="secondary"
                fontSizeCustom="text-16-24"
              />
            </div>
          </div>
          <div className="w-full">
            <div className="hidden w-full md:grid grid-cols-7">
              {daysOfWeek.map((day, index) => (
                <div
                  className="md:border-collapse md:border bg-white md:border-blue-ribbon-100"
                  key={index}
                  style={{
                    borderTop: "2px solid #DDE9FF",
                  }}
                >
                  <p className="p-3 h-auto font-inter-400 md:text-14-20 text-12-18 flex flex-col md:items-end items-center">
                    {day}
                  </p>
                </div>
              ))}
            </div>
            <CalendarGrid
              newCalendars={newCalendars}
              open={open}
              setOpen={setOpen}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              type={type}
              setType={setType}
              eventSelected={eventSelected}
              setEventSelected={setEventSelected}
              setFetchData={setFetchData}
            />

            <ReminderMobile
              day={(selectedDay as Date) || new Date()}
              eventSelected={eventSelected}
              setEventSelected={setEventSelected}
              open={open}
              setOpen={setOpen}
              type={type}
              setType={setType}
              eventList={eventList}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
