import BirdOopsIcon from "@mfc/assests/icons/cources/ic_bird_oops.svg";
import ic_close_circle from "@mfc/assests/icons/cources/ic_close_circle.svg";
import ic_filter from "@mfc/assests/icons/cources/ic_filter.svg";
import IcSearchBox from "@mfc/assests/icons/ic_search.svg";
import MaxContent from "@mfc/components/common/MaxContent";
import { getCourseSale } from "@mfc/helpers/api/course";
import { some } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { debounce, InputAdornment, TextField } from "@mui/material";
import Drawer from "@mui/material/Drawer";
import axios from "axios";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import FilterCourseCategory from "../filterCategory/FilterCourseCategory";

const CoursesList = dynamic(() => import("./CoursesList"), { ssr: false });

interface Props {
  suggestion: any;
}

interface CourseCategoryParams {
  page: number;
  size: number;
  term?: string;
  subCategoryIds?: string[];
  categoryIds?: string[];
  labels?: string[];
  subLabels?: string[];
  dayOfWeeks?: string[];
  timeOfDays?: string[];
  ratings?: number;
  languages?: string[];
  ageRanges?: string[];
  key?: string;
}

let cancelToken: any;

const Courses = ({ suggestion }: Props) => {
  const router = useRouter();
  const t = useTranslations();
  const { open, ...otherQuery } = router.query;
  const [loading, setLoading] = useState<boolean>(false);
  const [coursesInfo, setCoursesInfo] = useState<any[]>([]);
  const [pagination, setPagination] = useState<some>({ page: 0, size: 28 });
  const [openFilter, setOpenFilter] = useState<boolean>(false);
  const [filterCount, setFilterCount] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string | undefined>();

  const {
    term,
    subCategoryIds,
    categoryIds,
    labels,
    subLabels,
    dayOfWeeks,
    timeOfDays,
    ratings,
    languages,
    ageRanges,
    key,
  } = router.query;

  const fetchCourseSale = async () => {
    try {
      setLoading(true);
      const params: CourseCategoryParams = {
        page: pagination.page,
        size: pagination.size,
        ...(term && { term: term as string }),
        ...(subCategoryIds && {
          subCategoryIds: (subCategoryIds as string).split(","),
        }),
        ...(categoryIds && { categoryIds: (categoryIds as string).split(",") }),
        ...(labels && { labels: (labels as string).split(",") }),
        ...(subLabels && { subLabels: (subLabels as string).split(",") }),
        ...(dayOfWeeks && { dayOfWeeks: (dayOfWeeks as string).split(",") }),
        ...(timeOfDays && { timeOfDays: (timeOfDays as string).split(",") }),
        ...(ratings && { ratings: Number(ratings) }),
        ...(languages && { languages: (languages as string).split(",") }),
        ...(ageRanges && { ageRanges: (ageRanges as string).split(",") }),
        ...(key && term && { key: key as string }),
      };

      if (typeof cancelToken != typeof undefined) {
        cancelToken.cancel("request canceled");
      }
      cancelToken = axios.CancelToken.source();
      const res: any = await getCourseSale(params, {
        cancelToken: cancelToken.token,
      });
      if (res.data) setCoursesInfo(res?.data?.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isEmpty(otherQuery)) {
      if (pagination.page !== 0) setPagination({ page: 0, size: 28 });
      else fetchCourseSale();
    } else setCoursesInfo([]);
  }, [
    term,
    subCategoryIds,
    categoryIds,
    labels,
    subLabels,
    dayOfWeeks,
    timeOfDays,
    ratings,
    languages,
    ageRanges,
  ]);

  useEffect(() => {
    fetchCourseSale();
  }, [pagination, router.query]);

  const renderEmptyResults = () => {
    if (loading) return null;
    return (
      <div className="flex flex-col gap-6 items-center justify-center pt-[80px]">
        <Image
          src={BirdOopsIcon.src}
          alt=""
          width={106}
          height={100}
          className="sm:h-[172px] sm:w-[181px]"
        />
        <p className="text-14-20 sm:text-16-24 lg:text-20-28 font-inter-700 text-black">
          Không tìm thấy kết quả phù hợp
        </p>
      </div>
    );
  };

  const getContentUrl = () => {
    if (!term) return "";
    return `cho "${term}"`;
  };

  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (value.length > 0) {
        router.push({
          pathname: router.pathname,
          query: { ...router.query, term: value },
        });
      } else {
        router.push({
          pathname: router.pathname,
          query: { ...router.query, term: "" },
        });
      }
    }, 500),
    [router]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  useEffect(() => {
    if (term) {
      setSearchTerm(term as string);
    }
  }, [term]);

  return (
    <div className="pb-6 md:pb-[52px] pt-4 lg:pt-0">
      <MaxContent>
        <div className="flex items-start gap-5">
          <div className="min-w-[240px] w-[240px] hidden lg:flex flex-col bg-[rgba(255,255,255,0.40)]">
            <FilterCourseCategory
              category={suggestion?.aggregations || []}
              isSuggestion={false}
              setFilterCount={setFilterCount}
            />
          </div>
          <div className="w-full lg:w-[calc(100%_-_260px)]">
            <div className="flex lg:hidden justify-end mb-2">
              <div
                className={clsx(
                  "flex items-center gap-[10px] px-4 py-2 rounded-[99px]",
                  filterCount > 0 ? "bg-[#FFC32B]" : "bg-[#E5E4E4]"
                )}
                onClick={() => setOpenFilter(true)}
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Image
                    src={ic_filter}
                    alt=""
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                </div>
                <span className="text-14-20 font-inter-500 text-[#1A222E]">
                  Bộ lọc
                </span>
                {filterCount > 0 && (
                  <div className="w-6 h-6 flex items-center justify-center rounded-[50%] bg-white">
                    <span className="text-14-20 font-inter-400 text-[#1A222E]">
                      {filterCount}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 pb-6">
                <TextField
                  size="small"
                  value={searchTerm}
                  onChange={handleSearchChange}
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
              <div className="pb-2 md:pb-3 flex items-center justify-between">
                <span className="text-[#1A222E] font-inter-700 md:text-20-28 text-16-24">
                  {!isEmpty(router.query)
                    ? `Hiển thị ${
                        coursesInfo?.length
                      } kết quả ${getContentUrl()}`
                    : "Tất cả khóa học"}
                </span>
              </div>
              {isEmpty(coursesInfo) ? (
                renderEmptyResults()
              ) : (
                <CoursesList
                  search={pagination}
                  setSearch={setPagination}
                  data={coursesInfo}
                  showPagination={true}
                />
              )}
            </div>
          </div>
        </div>
      </MaxContent>
      <Drawer
        anchor={"bottom"}
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        sx={{
          "& .MuiDrawer-paper": {
            borderRadius: "24px 24px 0px 0px",
            height: "auto",
            maxHeight: "540px",
            padding: "12px 8px 24px 8px",
          },
        }}
      >
        <div className="flex items-center justify-end">
          <Image
            src={ic_close_circle}
            alt=""
            width={24}
            height={24}
            className="w-[24px] h-[24px]"
            onClick={() => setOpenFilter(false)}
          />
        </div>
        <FilterCourseCategory
          category={suggestion?.aggregations || []}
          isSuggestion={false}
          setFilterCount={setFilterCount}
        />
      </Drawer>
    </div>
  );
};

export default Courses;
