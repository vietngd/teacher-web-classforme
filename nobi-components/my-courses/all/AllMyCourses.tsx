import IcSearchBox from "@mfc/assests/icons/ic_search.svg";
import { IMyCourses } from "@mfc/helpers/interfaces/my-courses";
import { isEmpty } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import CircleProgressUIV2 from "@mfc/nobi-components/common/circle-progress/CircleProgressUIV2";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import { useGetMyCourses } from "@mfc/nobi-hooks/my-courses/useGetMyCourses";
import { InputAdornment, TextField } from "@mui/material";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import EmptyCourses from "../empty/EmptyCourses";

const AllMyCourses = ({ statuses }: { statuses: string | undefined }) => {
  const router = useRouter();
  const [requestGetMyCourses] = useGetMyCourses();

  const [loading, setLoading] = useState<boolean>(true);
  const [myCourses, setMyCourses] = useState<Array<IMyCourses>>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const pageSize = 15;
  const t = useTranslations();
  const totalPage = Math.ceil(total / pageSize);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const fetchMyCourses = (page: number) => {
    requestGetMyCourses(
      {
        page: page - 1,
        size: pageSize,
        types: "PRIVATE_CLASS, PAID_CLASS",
        statuses: statuses,
        term: searchTerm,
      },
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
                <p className="font-inter-700 md:text-20-28 text-14-20 text-primary">
                  {statuses === "ENDED,FINISHED"
                    ? t("IDS_COMPLETED_COURSES")
                    : statuses === "IN_PROGRESS"
                    ? t("IDS_ONGOING_COURSE")
                    : t("IDS_ALL_COURSES")}
                </p>
                <div className="flex items-center gap-2">
                  <TextField
                    size="small"
                    value={searchTerm}
                    onChange={(e: any) => {
                      setSearchTerm(e?.target?.value);
                    }}
                    placeholder={`${t("IDS_SEARCH")} ${t("IDS_CLASS_NAME")}`}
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
                <EmptyCourses action={false} title={t("IDS_NO_COURSES")} />
              ) : (
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 xxl:grid-cols-3 md:gap-5 gap-3`}
                >
                  {(myCourses ?? []).map((item: any, idx: number) => {
                    return <CircleProgressUIV2 index={idx} data={item} />;
                  })}
                </div>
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
export default AllMyCourses;
