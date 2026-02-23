import { useEffect, useState } from "react";
import { useGetMyCourses } from "@mfc/nobi-hooks/my-courses/useGetMyCourses";
import { IMyCourses } from "@mfc/helpers/interfaces/my-courses";
import CircleProgressUI from "@mfc/nobi-components/common/circle-progress/CircleProgressUI";
import { COLORS, MY_COURSE_STATUS } from "@mfc/helpers/constants/constants";
import { useRouter } from "next/router";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptyCourses from "@mfc/nobi-components/my-courses/empty/EmptyCourses";
import { useTranslations } from "next-intl";

const CoursesInProgress = () => {
  const router = useRouter();
  const [requestGetMyCourses] = useGetMyCourses();
  const [loading, setLoading] = useState<boolean>(true);
  const [myCourses, setMyCourses] = useState<Array<IMyCourses>>([]);
  const t = useTranslations();
  useEffect(() => {
    requestGetMyCourses(
      {
        page: 0,
        size: 500,
        statuses: `${MY_COURSE_STATUS.IN_PROGRESS}`,
        types: "PRIVATE_CLASS",
      },
      setLoading,
      (data: any) => {
        setMyCourses(data.items || []);
      },
      () => {}
    ).then(r => {});
  }, []);

  return (
    <>
      {!loading && (
        <>
          {/*Các khoá học đang diễn ra*/}
          {isEmpty(myCourses) ? (
            <EmptyCourses action={true} title={t("IDS_CREATE_OWN_COURSES")} />
          ) : (
            <div className={"flex flex-col md:gap-3 gap-2"}>
              <p className='font-inter-700 md:text-20-28 text-14-20 text-primary'>
                {t("IDS_ONGOING_COURSES")}
              </p>
              <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 gap-3`}>
                {(myCourses || []).map((item: any, idx: number) => {
                  return (
                    <CircleProgressUI
                      id={item?.id}
                      title={item?.name}
                      progress={item.progress.percent}
                      colorProgress={COLORS[idx % COLORS.length]}
                      key={idx}
                      onCallBack={() => {
                        router.push({ pathname: `/account/my-courses/${item?.id}` });
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};
export default CoursesInProgress;
