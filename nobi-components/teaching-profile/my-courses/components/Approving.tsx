import React, { useEffect, useState } from "react";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import MyCoursesTable from "../../my-courses/table/MyCoursesTable";
import InputSearch from "../../my-courses/table/InputSearch";
import {
  GetCoursesParams,
  MyCoursesData,
} from "@mfc/helpers/interfaces/myTeacherCourses";
import { useGetCourses } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourses";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptySearchCourses from "../../my-courses/table/EmptySearch";
import { useRouter } from "next/router";
import { MY_TEACHER_COURSES_STATUS } from "@mfc/helpers/constants/constants";
import EmptyDataCourse from "@mfc/nobi-components/teaching-profile/my-courses/table/EmptyData";
import IcEmptyData from "@mfc/assests/icons/ic_bird_empty_receive_point.svg";
import { useTranslations } from "next-intl";

let thisYear = new Date().getFullYear();

const Approving = () => {
  const [requestCourses] = useGetCourses();
  const router = useRouter();
  const t = useTranslations();
  const [loading, setLoading] = useState<boolean>(true);
  const [dataCourses, setDataCourses] = useState<MyCoursesData | null>(null);
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [term, setTerm] = useState<string>("");
  const [totalInit, setTotalInit] = useState<number>(0);
  const [firstFetch, setFirstFetch] = useState<boolean>(true);
  const onGetCourses = async (
    currentPage: number = 0,
    term: string = "",
    isSortAsc: boolean = true
  ) => {
    let params: GetCoursesParams = {
      term: term,
      page: currentPage,
      size: 10,
      statuses: MY_TEACHER_COURSES_STATUS.APPROVAL_IN_PROCESS,
      sort: isSortAsc ? "RECENTLY_UPDATED_DSC" : "RECENTLY_UPDATED_ASC",
    };
    await requestCourses(
      params,
      setLoading,
      (res: MyCoursesData) => {
        setDataCourses(res as MyCoursesData);
        if (firstFetch) {
          setFirstFetch(false);
          setTotalInit(res.total);
        }
      },
      () => {}
    ).then((r) => {});
  };
  useEffect(() => {
    onGetCourses(0, term, isAscCreatedDate).then((r) => {});
  }, [isAscCreatedDate, term]);

  return (
    <div className="w-full h-full">
      {!loading && (
        <div className="w-full rounded-lg bg-white flex flex-col p-3 md:p-6 gap-5 md:gap-6">
          <div
            className={
              "flex flex-row justify-between items-center border-b border-gray-1D pb-2 md:pb-4"
            }
          >
            <div
              className={
                "flex flex-col md:flex-row items-start md:items-center flex-1 md:gap-4"
              }
            >
              <p className="text-16-24 md:text-24-32 text-primary font-inter-700">{`Đang duyệt (${
                dataCourses?.total || 0
              })`}</p>
            </div>
            <div className={"w-[145px] md:w-auto"}>
              <ButtonCommon
                title={t("IDS_CREATE_NEW_COURSE")}
                size={"s"}
                disabled={false}
                bgOnHover={"#FD7D9E"}
                buttonType={"secondary"}
                onClick={() => {
                  router.push({
                    pathname: "/account/teaching-profile/my-courses/add-new",
                  });
                }}
              />
            </div>
          </div>

          {dataCourses && !isEmpty(dataCourses.items) ? (
            <>
              <div className={"flex flex-row justify-end"}>
                <InputSearch
                  value={term}
                  setTerm={(value: string) => {
                    setTerm(value);
                  }}
                  placeholder={t("IDS_FIND_COURSES")}
                />
              </div>
              <MyCoursesTable
                isAscCreatedDate={isAscCreatedDate}
                data={dataCourses}
                onSort={() => {
                  setIsAscCreatedDate(!isAscCreatedDate);
                }}
                onGetCourses={onGetCourses}
              />
            </>
          ) : !isEmpty(term) || totalInit ? (
            <>
              <div className={"flex flex-row justify-end"}>
                <InputSearch
                  value={term}
                  setTerm={(value: string) => {
                    setTerm(value);
                  }}
                  placeholder={t("IDS_FIND_COURSES")}
                />
              </div>
              <EmptySearchCourses />
            </>
          ) : (
            <EmptyDataCourse
              title={t("IDS_DONT_HAVE_COURSE_APPROVAL")}
              icon={IcEmptyData}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Approving;
