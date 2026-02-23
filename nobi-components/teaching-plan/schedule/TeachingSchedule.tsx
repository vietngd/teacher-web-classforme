import { IEvent } from "@mfc/helpers/interfaces/event";
import { useGetListEvent } from "@mfc/nobi-hooks/events/useGetListEvent";
import { addDays, format } from "date-fns";
import { useEffect, useState } from "react";
import { LESSON_CATEGORY } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptyCourses from "@mfc/nobi-components/my-courses/empty/EmptyCourses";
import { LessonReminderV2 } from "@mfc/nobi-components/overview/LessonReminderV2";
import { useTranslations } from "next-intl";

const TeachingSchedule = () => {
  const t = useTranslations()
  const [requestGetListEvent] = useGetListEvent();
  const [loading, setLoading] = useState<boolean>(true);
  const [classList, setClassList] = useState<IEvent[]>([]);

  const from = new Date();
  useEffect(() => {
    requestGetListEvent(
      {
        category: LESSON_CATEGORY.LESSON,
        from: format(new Date(), "yyyy-MM-dd"),
        to: format(addDays(new Date(), 365), "yyyy-MM-dd"),
      },
      setLoading,
      (res: any) => {
        setClassList(res.events);
      },
      () => {
      }
    );
  }, []);

  return (
    <>
      {!loading &&
        <>
          {
            isEmpty(classList) ?
              <EmptyCourses
                action={true}
                title={t('IDS_CREATE_YOUR_OWN_COURSES')}
              />
              :
              <div className="flex flex-col gap-3">
                <p className="hidden md:flex text-20-28 font-inter-700 text-[#252EAE]">
                  {t('IDS_TEACHING_SCHEDULE')}
                </p>
                {classList.map((item: any, idx: number) => {
                  return <LessonReminderV2 lesson={item} />;
                })}
              </div>
          }
        </>
      }
    </>
  );
};
export default TeachingSchedule;
