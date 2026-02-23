import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import SearchIcon from "@mfc/assests/icons/ic_search_v3.svg";
import { MyCoursesData } from "@mfc/helpers/interfaces/myTeacherCourses";
import { isEmpty } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import EmptyDataCourse from "@mfc/nobi-components/teaching-profile/my-courses/table/EmptyData";
import { useGetCourses, useGetTeacherApproved } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourses";
import { useAppSelector } from "@mfc/redux/hooks";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import EmptySearchCourses from "../../my-courses/table/EmptySearch";
import MyCoursesTable from "../../my-courses/table/MyCoursesTable";

const AllMyCourses = () => {
  const { profile } = useAppSelector((state) => state.common)
  const [requestCourses] = useGetCourses();
  const [requestGetTeacherApproved] = useGetTeacherApproved();
  const t = useTranslations();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const [dataCourses, setDataCourses] = useState<MyCoursesData | null>(null);
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [term, setTerm] = useState<string>("");
  const [totalInit, setTotalInit] = useState<number>(0);
  const [firstFetch, setFirstFetch] = useState<boolean>(true);
  const [selectStatus, setSelectStatus] = useState<any>(null);
  const [isTeacherApproved, setTeacherApproved] = useState<boolean>(false)

  const onGetCourses = async (
    currentPage: number = 0,
    term: string = "",
    isSortAsc: boolean = true
  ) => {
    let params = {
      term: term,
      page: currentPage,
      size: 10,
      sort: isSortAsc ? "RECENTLY_UPDATED_DSC" : "RECENTLY_UPDATED_ASC",
      statuses: selectStatus,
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
      () => { }
    ).then(r => { });
  };
  useEffect(() => {
    onGetCourses(0, term, isAscCreatedDate).then(r => { });
  }, [isAscCreatedDate, term, selectStatus]);

  const onGetTeacherApproved = async () => {
    await requestGetTeacherApproved(
      setLoading,
      (res: boolean) => {
        setTeacherApproved(res);
      },
      () => { }
    ).then(r => { });
  };
  useEffect(() => {
    if (!isEmpty(profile)) onGetTeacherApproved().then(r => { });
  }, [profile]);

  const options = [
    { label: t("IDS_DRAFT"), value: "DRAFT" },
    { label: t("IDS_APPROVED"), value: "PUBLISHED" },
    { label: t("IDS_PENDING_APPROVAL"), value: "WAITING_APPROVAL" },
    { label: t("IDS_UNDER_APPROVAL"), value: "APPROVAL_IN_PROCESS" },
    { label: t("IDS_REJECTED"), value: "REJECTED" },
  ];

  return (
    <div className='w-full h-full'>
      {!loading && (
        <div className='w-full rounded-lg bg-white flex flex-col p-3 md:p-6 gap-5 md:gap-6'>
          <div className="flex flex-row justify-between items-center border-b border-gray-1D pb-2 md:pb-4">
            <div
              className={"flex flex-col md:flex-row items-start md:items-center flex-1 md:gap-4"}>
              <p className='text-16-24 md:text-24-32 text-primary font-inter-700'>
                {`${t("IDS_MY_COURSES")} ${(dataCourses?.total || 0) > 0 ? `(${dataCourses?.total})` : ""}`}
              </p>
            </div>
            {totalInit != 0 ? (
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
            ) : null}
          </div>

          {dataCourses && !isEmpty(dataCourses.items) ? (
            <>
              <div className='flex flex-col md:flex-row gap-3 w-full'>
                <div className='w-full h-[40px] md:h-[40px] flex items-center gap-2 px-2 md:px-4 py-1 md:py-2 rounded-[4px] border-[1px] border-blue-300'>
                  <Image
                    alt=''
                    src={SearchIcon.src}
                    width={24}
                    height={24}
                    className='w-[20px] h-[20px] md:w-[24px] md:h-[24px]'
                  />
                  <input
                    value={term}
                    type='text'
                    className={clsx(
                      "w-full h-full focus:border-none text-16-24 font-inter-400 tracking-[0.2px]",
                      "placeholder:text-gray-1 focus-visible:outline-none placeholder:text-14-20"
                    )}
                    placeholder={t("IDS_FIND_COURSES")}
                    onChange={(e: any) => {
                      setTerm(e?.target?.value);
                    }}
                  />
                </div>
                <div className='w-full md:w-[324px]'>
                  <Autocomplete
                    options={options}
                    getOptionLabel={option => ` ${option.label}`}
                    size='small'
                    sx={{
                      mt: 0,
                      mb: 0,
                      "& fieldset": {
                        border: "1px solid #9CBAFF !important",
                      },
                      ".Mui-disabled:hover fieldset": {
                        border: "1px solid !important",
                      },
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        placeholder={t("IDS_SEARCH_BY_STATUS")}
                        sx={{
                          width: "100%",
                          height: "100%",
                          "& input": {
                            fontSize: "16px",
                            fontFamily: "Inter Regular",
                            letterSpacing: "0.2px",
                          },
                          "& .MuiInputBase-input::placeholder": {
                            fontSize: "14px",
                            fontFamily: "Inter Regular",
                            fontWeight: "400",
                            color: "#000000",
                          },
                          "@media (max-width: 640px)": {
                            "& input": {
                              fontSize: "14px",
                              fontFamily: "Inter Regular",
                              fontWeight: "400",
                              color: "#000000",
                            },
                            "& .MuiInputBase-input::placeholder": {
                              fontSize: "14px",
                              fontFamily: "Inter Regular",
                              fontWeight: "400",
                              color: "#000000",
                            },
                          },
                        }}
                      />
                    )}
                    renderOption={(props, option) => (
                      <li
                        {...props}
                        className='text-14-20 md:text-16-24 py-1 px-2 md:p-2 hover:bg-[#ECF3FF] cursor-pointer'>
                        {option.label}
                      </li>
                    )}
                    onChange={(event, value) => {
                      const selectedStatus = value?.value || null;
                      setSelectStatus(selectedStatus);
                    }}
                  />
                </div>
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
              <div className='flex gap-3'>
                <div className='w-full h-[40px] md:h-[40px] flex items-center gap-2 px-2 md:px-4 py-1 md:py-2 rounded-[4px] border-[1px] border-blue-300'>
                  <Image
                    alt=''
                    src={SearchIcon.src}
                    width={24}
                    height={24}
                    className='w-[20px] h-[20px] md:w-[24px] md:h-[24px]'
                  />
                  <input
                    value={term}
                    type='text'
                    className={clsx(
                      "w-full h-full focus:border-none text-16-24 font-inter-400 tracking-[0.2px]",
                      "placeholder:text-gray-1 focus-visible:outline-none placeholder:text-14-20"
                    )}
                    placeholder={t("IDS_FIND_COURSES")}
                    onChange={(e: any) => {
                      setTerm(e?.target?.value);
                    }}
                  />
                </div>
                <div className='w-full md:w-[324px]'>
                  <Autocomplete
                    options={options}
                    getOptionLabel={option => option.label}
                    size='small'
                    sx={{
                      mt: 0,
                      mb: 0,
                      "& fieldset": {
                        border: "1px solid #9CBAFF !important",
                      },
                      ".Mui-disabled:hover fieldset": {
                        border: "1px solid !important",
                      },
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        placeholder={t("IDS_SEARCH_BY_STATUS")}
                        sx={{
                          width: "100%",
                          height: "100%",
                          "& input": {
                            fontSize: "16px",
                            fontFamily: "Inter Regular",
                            letterSpacing: "0.2px",
                          },
                          "& .MuiInputBase-input::placeholder": {
                            fontSize: "14px",
                            fontFamily: "Inter Regular",
                            color: "#000000",
                          },
                        }}
                      />
                    )}
                    onChange={(event, value) => {
                      const selectedStatus = value?.value || null;
                      setSelectStatus(selectedStatus);
                    }}
                  />
                </div>
              </div>
              <EmptySearchCourses />
            </>
          ) : (
            <EmptyDataCourse
              title={!isTeacherApproved ? t("IDS_EMPTY_COURSE_TEACHER_NOT_APPROVED_TITLE") : t("IDS_NO_COURSES")}
              content={!isTeacherApproved ? t('IDS_EMPTY_COURSE_TEACHER_NOT_APPROVED_DESCRIPTION') : t("IDS_CREATE_NEW_COURSE_CFM")}
              icon={IcBirdMac}
              action={isTeacherApproved}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default AllMyCourses;
