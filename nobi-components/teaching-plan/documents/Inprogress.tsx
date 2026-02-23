import { COLORS, MY_COURSE_STATUS } from "@mfc/helpers/constants/constants";
import { IMyCourses } from "@mfc/helpers/interfaces/my-courses";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useGetMyCourses } from "@mfc/nobi-hooks/my-courses/useGetMyCourses";
import * as React from "react";
import CircleProgressUI from "../../common/circle-progress/CircleProgressUI";
import EmptyOrders from "../components/EmptyTeachingPlan";
import EmptyTeachingPlan from "../components/EmptyTeachingPlan";
import { useRouter } from "next/router";
import EmptyCourses from "@mfc/nobi-components/my-courses/empty/EmptyCourses";
import { useTranslations } from "next-intl";

export interface IDoneProps {
}

export function CourseInprogress(props: IDoneProps) {
  const t = useTranslations()
  const router = useRouter();
  const [requestGetMyCourses] = useGetMyCourses();
  const [loading, setLoading] = React.useState<boolean>(true);
  const [myCourses, setMyCourses] = React.useState<Array<IMyCourses>>([]);

  React.useEffect(() => {
    requestGetMyCourses(
      {
        page: 0,
        size: 500,
        statuses: `${MY_COURSE_STATUS.IN_PROGRESS}`,
      },
      setLoading,
      (data: any) => {
        setMyCourses(data.items || []);
      },
      () => {
      }
    ).then((r) => {
    });
  }, []);
  return (
    <>
      {!loading && (
        <>
          {isEmpty(myCourses) ?
            <EmptyCourses
              action={true}
              title={t('IDS_CREATE_YOUR_OWN_COURSES')}
            />
            :
            <div className={"flex flex-col gap-3"}>
              <p className="font-inter-700 md:text-20-28 text-16-24 text-primary">
                {t('IDS_ONGOING_COURSES')}
              </p>

              <div
                className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-y-3 md:space-y-0 md:gap-3`}
              >
                {(myCourses || []).map((item: any, idx: number) => {
                  return (
                    <React.Fragment key={idx}>
                      <CircleProgressUI
                        id={item?.id}
                        title={item?.name}
                        progress={item.progress.percent}
                        colorProgress={COLORS[idx % COLORS.length]}
                        key={idx}
                        onCallBack={() => {
                          router.push({
                            pathname: `/account/teaching-plan/document/${item?.id}`,
                          });
                        }}
                      />
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          }
        </>
      )}
    </>
  );
}
