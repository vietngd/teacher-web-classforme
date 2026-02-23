import { Lesson as LessonType } from "@mfc/helpers/interfaces/Lesson";
import { useRouter } from "next/router";
import { LessonReminder } from "@mfc/nobi-components/common/lesson/LessonReminder";
import { isEmpty } from "@mfc/helpers/utils/common";
import { LessonComingUp } from "@mfc/nobi-components/common/lesson/LessonComingUp";
import { IEvent } from "@mfc/helpers/interfaces/event";
import { EmptyLesson } from "@mfc/nobi-components/common/lesson/EmptyLesson";
import { useTranslations } from "next-intl";

export interface ILessonProps {
  comingUpLessons: Array<IEvent>;
  todoNow: Array<IEvent>;
}

export function Lesson({ comingUpLessons, todoNow }: ILessonProps) {
  const t = useTranslations();
  const router = useRouter();
  // if (isEmpty(comingUpLessons) && isEmpty(todoNow)) return <></>;
  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-4">
      {!isEmpty(comingUpLessons) ? (
        <div className="flex flex-col lg:gap-3 gap-2 mb-4">
          <div className="flex lg:block justify-between items-center">
            <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
              {t("IDS_COURSE_UPCOMING")}
            </p>
            {comingUpLessons.length > 2 && (
              <p
                onClick={() => {
                  router.push({ pathname: "/account/teaching-plan/schedule" });
                }}
                className="text-right lg:hidden text-primary md:text-14-20 text-12-16 font-inter-500 underline cursor-pointer"
              >
                {t("IDS_VIEW_MORE")}
              </p>
            )}
          </div>

          <div className="flex flex-col lg:gap-3 gap-2">
            {comingUpLessons.slice(0, 2).map((lesson, index) => {
              return <LessonComingUp key={index} lesson={lesson} />;
            })}
          </div>
          {comingUpLessons.length > 2 && (
            <p
              onClick={() => {
                router.push({ pathname: "/account/teaching-plan/schedule" });
              }}
              className="text-right hidden lg:block text-primary md:text-14-20 text-12-16 font-inter-500 underline cursor-pointer"
            >
              {t("IDS_VIEW_MORE")}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col lg:gap-3 gap-2 mb-4">
          <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
            {t("IDS_COURSE_UPCOMING")}
          </p>
          <EmptyLesson
            title={
              <span>
                {t("IDS_NO_UPCOMING_CLASSES")}
                <br />
                {t("IDS_TODAY_TOMORROW")}
              </span>
            }
            content={""}
            isShowButton={false}
          />
        </div>
      )}
      {!isEmpty(todoNow) ? (
        <div className="flex flex-col gap-3 mb-4">
          <div className="flex lg:block justify-between items-center">
            <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
              {t("IDS_TODO")}
            </p>
            {todoNow.length > 2 && (
              <p
                onClick={() => {
                  router.push({ pathname: "/account/teaching-plan/todo" });
                }}
                className="text-right lg:hidden  text-primary text-14-20 font-inter-500 underline cursor-pointer"
              >
                {t("IDS_VIEW_MORE")}
              </p>
            )}
          </div>
          <div className="flex flex-col lg:gap-3 gap-2">
            {todoNow.slice(0, 2).map((lesson, index) => {
              return <LessonReminder key={index} lesson={lesson} />;
            })}
          </div>
          {todoNow.length > 2 && (
            <p
              onClick={() => {
                router.push({ pathname: "/account/teaching-plan/todo" });
              }}
              className="text-right hidden lg:block text-primary text-14-20 font-inter-500 underline cursor-pointer"
            >
              {t("IDS_VIEW_MORE")}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col lg:gap-3 gap-2 mb-4">
          <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
            {t("IDS_TODO")}
          </p>
          <EmptyLesson
            title={t("IDS_NO_TASKS")}
            isShowButton={false}
          />
        </div>
      )}
    </div>
  );
}
