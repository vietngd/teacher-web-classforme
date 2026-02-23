import { LESSON_CATEGORY } from "@mfc/helpers/constants/constants";
import { IEvent } from "@mfc/helpers/interfaces/event";
import ClockGray from "@mfc/assests/icons/ClockGray.svg";
import FileText from "@mfc/assests/icons/FileText.svg";
import {
  checkToday,
  checkTomorow,
  formattedTime,
} from "@mfc/helpers/utils/calendar";
import { useGetListEvent } from "@mfc/nobi-hooks/events/useGetListEvent";
import clsx from "clsx";
import { addDays, format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/router";
import * as React from "react";
import { useState } from "react";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptyCourses from "@mfc/nobi-components/my-courses/empty/EmptyCourses";
import { TooltipCommon } from "@mfc/nobi-components/common/tooltip/TooltipCommon";
import { useTranslations } from "next-intl";

export interface ITodoNowProps {
}

export function TodoNow(props: ITodoNowProps) {
  const t = useTranslations()
  const router = useRouter();
  const [requestUseGetAssignment] = useGetListEvent();
  const [loading, setLoading] = useState<boolean>(true);
  const [events, setEvents] = React.useState<IEvent[]>([]);

  React.useEffect(() => {
    requestUseGetAssignment(
      {
        from: format(new Date(), "yyyy-MM-dd"),
        to: format(addDays(new Date(), 365), "yyyy-MM-dd"),
        category: `${LESSON_CATEGORY.REMINDER},${LESSON_CATEGORY.SUBMISSION_EVALUATION}`,
      },
      setLoading,
      (res: any) => {
        setEvents(res.events);
      },
      () => {
      }
    ).then((r) => {
    });
  }, []);

  const onViewCoursesDetail = (item: IEvent) => {
    if (item?.refData?.clazz?.id) {
      router.push(`/account/my-courses/${item?.refData?.clazz?.id}`);
    }
  };

  const onViewAssignment = (item: IEvent) => {
    if (item?.refData?.assignment?.id) {
      router.push({
        pathname: `/account/my-courses/${item?.refData?.clazz?.id}`,
        query: {
          assignment: item?.refData?.assignment?.id
        },
      });
    }
  };
  return (
    <>
      {
        !loading &&
        <>
          {isEmpty(events) ?
            <EmptyCourses
              title={t('IDS_YOU_DONT_ANY_WORK_YET')}
            /> :
            <>
              <p className="hidden md:flex text-20-28 font-inter-700 text-[#252EAE] md:pb-4">
                {t('IDS_TODO')}
              </p>
              <div className="flex flex-col gap-3">
                {events.map((event: IEvent, index: number) => {
                  const startTime = new Date(event.startAt);
                  const endTime = event.endAt ? new Date(event.endAt) : null;
                  const clazzId = event?.refData?.clazz?.id;
                  const isToday = checkToday(startTime);
                  const isTommorow = checkTomorow(startTime);

                  return (
                    <div key={index}>
                      <div className="bg-[#ECF3FF] rounded-[4px_4px_0_0] px-2 py-1 flex flex-col md:hidden">
                        <p className="text-10-16 text-[#6D6D6D] font-inter-400">
                          {event?.category === LESSON_CATEGORY.REMINDER ? t('IDS_PERSONAL_EVENTS') : t('IDS_COURSE_CLASSES')}
                        </p>
                        <p
                          className="text-14-20 text-black font-inter-500 one-line-text"
                          title={event?.refData?.clazz?.name}
                        >
                          {event?.refData?.clazz?.name}
                        </p>
                      </div>
                      <div
                        className={`flex bg-white gap-3 md:gap-5 rounded-[0_0_4px_4px] md:rounded-lg px-2 py-1 md:py-2 md:px-5`}
                      >
                        <div className="flex flex-col gap-1 justify-center items-center">
                          <p className="text-center font-inter-700 md:text-20-28 text-16-24 text-secondaryV3 w-[92px]">
                            {t('IDS_MONTH')} {startTime.getMonth() + 1}
                          </p>
                          <p className="text-center text-12-16 md:text-16-24 text-black font-inter-500">
                            {startTime.getDate()}
                          </p>

                          {/*Tag time and time in mobile*/}
                          <div className="text-12-16 text-[#454545] md:hidden font-inter-500 flex gap-1">
                            {/* <Image alt="" src={ClockGray.src} width={16} height={16} /> */}
                            <span>{`${formattedTime(startTime)}${endTime ? ` - ${formattedTime(endTime)}` : ''}`}</span>
                          </div>
                        </div>

                        {/*Tag time and time in desktop*/}
                        <div className={`md:flex flex-col gap-1 w-[112px] hidden items-center justify-center`}>
                          {(isToday || isTommorow) && (
                            <div className="">
                              <span className="text-button-primary font-inter-500 md:px-2 px-1 py-[2px] text-12-16 rounded bg-[#DFF6E4]">
                                {isToday && t('IDS_TODAY')?.toUpperCase()}
                                {isTommorow && t('IDS_TOMORROW')}
                              </span>
                            </div>
                          )}
                          <div className={`flex gap-1 ${(!isToday || !isTommorow) && "px-3"}`}>
                            {/* <Image width={16} height={16} src={ClockGray.src} alt="" /> */}
                            <p className="md:text-14-20 text-[#454545] font-inter-500">
                              {`${formattedTime(startTime)}${endTime ? ` - ${formattedTime(endTime)}` : ''}`}
                            </p>
                          </div>
                        </div>

                        {/*Render name clazz desktop*/}
                        <div
                          className={`hidden md:flex md:flex-col md:justify-center flex-1 cursor-pointer overflow-hidden w-[30%]`}
                          onClick={() => {
                            onViewCoursesDetail(event)
                          }}
                        >
                          <p className="text-12-16 text-[#6D6D6D] font-inter-400 mb-[2px] h-[20px]">
                            {event?.category === LESSON_CATEGORY.REMINDER ? t('IDS_PERSONAL_EVENTS') : t('IDS_COURSE_CLASSES')}
                          </p>
                          <p
                            className={`text-black md:text-16-24 text-14-20 font-inter-600`}
                          >
                            <TooltipCommon fontBold="font-inter-500 !text-black" lesson={event?.refData?.clazz || event || '-'} />
                          </p>
                        </div>

                        {/*Render name clazz mobile*/}
                        <div className="md:hidden flex flex-1 flex-col justify-center gap-1 overflow-hidden">
                          {event?.category !== LESSON_CATEGORY.REMINDER ?
                            <p
                              className={clsx(
                                `font-inter-500 text-14-20 text-black cursor-pointer`,
                                isToday || isTommorow ? 'one-line-text' : 'two-line-text'
                              )}
                              onClick={() => {
                                onViewCoursesDetail(event)
                              }}
                            >
                              {event.refData?.clazz?.name}
                            </p>
                            :
                            <p
                              className={clsx(
                                clazzId ? 'cursor-pointer' : '',
                                `font-inter-500 text-14-20 text-black`,
                                isToday || isTommorow ? 'one-line-text' : 'two-line-text'
                              )}
                              onClick={() => onViewAssignment(event)}
                            >
                              {event?.name}
                            </p>
                          }
                          {(isToday || isTommorow) && (
                            <div className="flex">
                              <span className="text-button-primary font-inter-500 px-1 py-[2px] text-12-16 rounded bg-[#DFF6E4]">
                                {isToday && t('IDS_TODAY')?.toUpperCase()}
                                {isTommorow && t('IDS_TOMORROW')}
                              </span>
                            </div>
                          )}
                        </div>
                        <div
                          onClick={() => onViewAssignment(event)}
                          className={clsx(clazzId ? "cursor-pointer" : "",
                            "hidden md:flex md:flex-col md:justify-center font-inter-500 flex-1 text-black md:text-16-24 w-[30%]"
                          )}
                        >
                          {!isEmpty(event.refData) &&
                            <>
                              <p className="text-12-16 text-[#6D6D6D] font-inter-400 mb-[2px] h-[20px]">
                                {t('IDS_TASKS')}
                              </p>
                              <p
                                className={`text-black md:text-16-24 text-14-20 font-inter-600`}
                              >
                                <TooltipCommon fontBold="font-inter-500 !text-black" lesson={event || '-'} />
                              </p>
                            </>
                          }
                        </div>
                        <div
                          className={clsx(clazzId ? "cursor-pointer" : "",
                            "flex items-center"
                          )}
                          onClick={() => onViewAssignment(event)}
                        >
                          <Image className={clsx(clazzId ? "" : "opacity-0")} alt="" src={FileText.src} width={24} height={24} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          }
        </>
      }
    </>
  );
}
