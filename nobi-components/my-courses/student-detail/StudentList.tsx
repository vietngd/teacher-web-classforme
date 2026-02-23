import IcSearchBox from "@mfc/assests/icons/ic_search.svg";
import { isEmpty, removeEmptyFields } from "@mfc/helpers/utils/common";
import CircleProgressUIV2 from "@mfc/nobi-components/common/circle-progress/CircleProgressUIV2";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import { useGetStudentList } from "@mfc/nobi-hooks/my-courses/useGetStudentList";
import { InputAdornment, TextField } from "@mui/material";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import EmptyCourses from "../empty/EmptyCourses";
import StudentListV2 from "./StudentListV2";

const StudentList = ({ classId }: { classId?: string }) => {
  const router = useRouter();
  const [requestGetStudentList] = useGetStudentList();

  const [loading, setLoading] = useState<boolean>(true);
  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const pageSize = 10;
  const t = useTranslations();
  const totalPage = Math.ceil(total / pageSize);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const fetchMyCourses = (page: number) => {
    const params = removeEmptyFields({
      page: page - 1,
      size: pageSize,
      term: searchTerm,
    });

    requestGetStudentList(
      params,
      setLoading,
      (data: any) => {
        setMyCourses(data.items || []);
        setTotal(data.total || 0);
      },
      () => {}
    );
  };

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setCurrentPage(1);
      fetchMyCourses(1);
    }, 300);

    return () => {
      clearTimeout(timeOut);
    };
  }, [searchTerm]);

  useEffect(() => {
    fetchMyCourses(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      {!loading && (
        <>
          <div className="flex flex-col gap-2">
            <div className={"flex flex-col md:gap-3 gap-2"}>
              <div className="flex flex-col md:flex-row items-center justify-between">
                {isEmpty(classId) ? (
                  <p className="font-inter-700 md:text-20-28 text-14-20 text-primary">
                    {t("IDS_STUDENT_LIST")}
                  </p>
                ) : (
                  <div></div>
                )}
                <div className="flex items-center gap-2">
                  <TextField
                    size="small"
                    value={searchTerm}
                    onChange={(e: any) => {
                      setSearchTerm(e?.target?.value);
                    }}
                    placeholder={`${t("IDS_SEARCH")}`}
                    fullWidth
                    sx={{
                      mt: 0,
                      mb: 0,
                      "&:hover fieldset": {
                        border: "1px solid #9CBAFF !important",
                      },
                      ".Mui-disabled:hover fieldset": {
                        border: "1px solid !important",
                      },
                      backgroundColor: "white",
                      overflow: "hidden",
                      borderRadius: "4px",
                    }}
                    inputProps={{
                      style: {
                        fontSize: 14,
                        padding: "0 8px",
                        height: 40,
                      },
                    }}
                    InputProps={{
                      // inputRef: textFieldRef,
                      startAdornment: (
                        <InputAdornment position="start">
                          <img src={IcSearchBox.src} alt="" />
                        </InputAdornment>
                      ),
                    }}
                    className="lg:w-[394px] w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </div>
              </div>
              {isEmpty(myCourses) ? (
                <EmptyCourses
                  action={false}
                  title={t("IDS_NO_RESULTS_FOUND")}
                />
              ) : (
                <StudentListV2
                  hiddenLastClass={true}
                  title={t("IDS_STUDENT_LIST")}
                  items={myCourses}
                  total={total}
                  viewMoreLink={""}
                  currentPage={currentPage}
                  pageSize={pageSize}
                  handleChangePage={handlePageChange}
                  emptyTitle={t("IDS_NO_RESULTS_FOUND")}
                />
              )}
            </div>
            {total > pageSize && (
              <div>
                <CustomPagination
                  currentPage={currentPage}
                  totalPage={totalPage}
                  totalData={total}
                  pageSize={pageSize}
                  handleChangePage={handlePageChange}
                />
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};
export default StudentList;
