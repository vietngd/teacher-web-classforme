import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { some } from "@mfc/helpers/constants/constants";
import {
  GetCoursesParams,
  MyCoursesData,
} from "@mfc/helpers/interfaces/myTeacherCourses";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptyDataCourse from "@mfc/nobi-components/teaching-profile/my-courses/table/EmptyData";
import { useGetReviews } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetReviews";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import EmptySearchCourses from "../table/EmptySearch";
import MyCoursesTable from "../table/MyReviewsTable";
import SearchReviews from "./SearchReviews";

const AllMyReviews = () => {
  const t = useTranslations()
  const [requestGetReviews] = useGetReviews();
  const router = useRouter();
  const { status } = router.query;
  const [loading, setLoading] = useState<boolean>(true);
  const [dataCourses, setDataCourses] = useState<MyCoursesData | null>(null);
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [term, setTerm] = useState<string>("");
  const [value, setValue] = useState<some>({});
  const [totalInit, setTotalInit] = useState<number>(0);
  const [firstFetch, setFirstFetch] = useState<boolean>(true);

  const resetValue = () => {
    setValue({
      term: "",
      page: 0,
    });
  };

  const onGetCourses = async () => {
    let params: any = {
      ...value,
      size: 10,
      ratings: value?.star,
      progressStatuses: value?.status,
    };
    await requestGetReviews(
      params,
      setLoading,
      (res: MyCoursesData) => {
        setDataCourses(res as MyCoursesData);
        if (firstFetch) {
          setFirstFetch(false);
          setTotalInit(res.total);
        }
      },
      () => { }
    ).then((r) => { });
  };
  useEffect(() => {
    onGetCourses();
  }, [isAscCreatedDate, value, status]);

  return (
    <div className="w-full h-full">
      {!loading && (
        <div className="w-full rounded-lg bg-white flex flex-col p-3 md:p-6 gap-4 md:gap-4">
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
              <p className="text-16-24 md:text-24-32 text-primary font-inter-700">
                {(status as string) == "New"
                  ? t('IDS_PENDING')
                  : (status as string) == "COMPLETE"
                    ? t('IDS_PROCESSED')
                    : t('IDS_ALL_REVIEWS')}
              </p>
            </div>
          </div>

          {dataCourses && !isEmpty(dataCourses.items) ? (
            <>
              <SearchReviews
                resetValue={resetValue}
                setValue={setValue}
                value={value}
              />
              <MyCoursesTable
                setValue={setValue}
                value={value}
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
              <SearchReviews
                resetValue={resetValue}
                setValue={setValue}
                value={value}
              />
              <EmptySearchCourses />
            </>
          ) : (
            <EmptyDataCourse
              title={t('IDS_NO_REVIEWS')}
              content={t('IDS_CREATE_NEW_COURSE_CFM')}
              icon={IcBirdMac}
              action={true}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default AllMyReviews;
