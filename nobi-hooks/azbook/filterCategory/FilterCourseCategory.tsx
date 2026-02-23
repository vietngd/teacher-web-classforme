import Image from "next/image";
// import ic_course_label from "@mfc/assests/icons/cources/ic_course_label.svg";
// import ic_category from "@mfc/assests/icons/cources/ic_category.svg";
// import ic_time from "@mfc/assests/icons/cources/ic_time.svg";
// import ic_rate from "@mfc/assests/icons/cources/ic_rate.svg";
// import ic_language from "@mfc/assests/icons/cources/ic_language.svg";
// import ic_age_range from "@mfc/assests/icons/cources/ic_age_range.svg";
import ic_star from "@mfc/assests/icons/cources/ic_star.svg";
import ic_uncheck_box from "@mfc/assests/icons/cources/ic_uncheck_box.svg";
import ic_checked_box from "@mfc/assests/icons/cources/ic_checked_box.svg";
import ic_arrow_down_filter from "@mfc/assests/icons/cources/ic_arrow_down_filter.svg";
import ic_close_filer from "@mfc/assests/icons/cources/ic_close_filer.svg";
import {
  isEmpty,
  removeDuplicateString,
  removeEmptyFields,
} from "@mfc/helpers/utils/common";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { useRouter } from "next/router";

interface Props {
  category: any;
  isSuggestion: boolean;
  setFilterCount: any;
}

// const CATEGORY_INFO: any = {
//   LABEL_COURSE: { icon: ic_course_label, name: "Loại khóa học", color: '#DC21FB', field: 'subLabels' },
//   CATEGORY: { icon: ic_category, name: "Môn học", color: '#2178FB', field: 'subCategoryIds' },
//   TIME_OF_DAY: { icon: ic_time, name: "Thời gian học", color: '#FF5883', field: 'timeOfDays' },
//   DAY_OF_WEEK: { icon: ic_time, name: "Thời gian học", color: '#FF5883', field: 'dayOfWeeks' },
//   RATING: { icon: ic_rate, name: "Đánh giá", color: '#059341', field: 'ratings' },
//   LANGUAGE: { icon: ic_language, name: "Ngôn ngữ", color: '#B52C3E', field: 'languages' },
//   AGE_RANGE: { icon: ic_age_range, name: "Độ tuổi", color: '#FB9F21', field: 'ageRanges' },
// }
const CATEGORY_INFO: any = {
  CATEGORY: { name: "Môn học", field: "subCategoryIds" },
  TIME_OF_DAY: { name: "Thời gian học", field: "timeOfDays" },
  DAY_OF_WEEK: { name: "Thời gian học", field: "dayOfWeeks" },
  // LABEL_COURSE: { name: 'Khóa học', field: 'subLabels' },
  LABEL_TEACHER: { name: "Giáo viên", field: "subLabels" },
  // RATING: { name: 'Đánh giá', field: 'ratings' },
  // LANGUAGE: { name: 'Ngôn ngữ', field: 'languages' },
  AGE_RANGE: { name: "Độ tuổi", field: "ageRanges" },
};

const FilterCourseCategory = ({
  category,
  isSuggestion,
  setFilterCount,
}: Props) => {
  const router = useRouter();
  const [collapse, setCollapse] = useState<string[]>([]);
  const [categoriesExpanded, setCategoriesExpanded] = useState<string[]>([]);

  const renderStar = (max: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((el: number) => {
          if (el > max) return null;
          return <Image src={ic_star} alt="" width={20} height={20} key={el} />;
        })}
      </div>
    );
  };
  const handleFilter = (newQuery: any) => {
    router.push({ pathname: router.pathname, query: newQuery }, undefined, {
      scroll: false,
    });
  };
  const renderCheckbox = (isChecked: boolean) => {
    return (
      <>
        {isChecked ? (
          <Image
            src={ic_checked_box}
            width={24}
            height={24}
            alt=""
            className="w-6 min-w-[24px] h-6 mr-1 cursor-pointer"
          />
        ) : (
          <Image
            src={ic_uncheck_box}
            width={24}
            height={24}
            alt=""
            className="w-6 min-w-[24px] h-6 mr-1 cursor-pointer"
          />
        )}
      </>
    );
  };
  const onClickCollapseExpandCategory = (key: string) => {
    setCategoriesExpanded((prevState) => {
      if (prevState.includes(key)) {
        return prevState.filter((item) => item !== key);
      } else {
        return [...prevState, key];
      }
    });
  };

  const renderItem = (key: string) => {
    if (isEmpty(category)) return null;
    const data = (category || []).find((v: any) => v?.key === key) || {};
    const options = data?.options || [];
    const item = CATEGORY_INFO?.[key];
    const field = item?.field;
    const isTime = key === "DAY_OF_WEEK" || key === "TIME_OF_DAY";
    const isThreeColumnMobile =
      key === "DAY_OF_WEEK" || key === "LANGUAGE" || key === "AGE_RANGE";
    const isShowCheckbox = key !== "CATEGORY";
    const isCategory = key === "CATEGORY";
    const isShowCollapse = isCategory && !isEmpty(options);
    const valueFilterStr: string = (router.query?.[field] as string) || "";
    const valueFilterArr: string[] = valueFilterStr.split(",").filter((v) => v);
    if (isEmpty(item)) return <></>;

    const isCategoryExpanded = categoriesExpanded.includes(key);
    return (
      <div className="flex flex-col px-3">
        {key !== "DAY_OF_WEEK" && (
          <button
            className="flex items-center gap-1 h-[40px] justify-between"
            onClick={() => onClickCollapseExpandCategory(key)}
          >
            {/* <Image src={item?.icon} alt="" width={24} height={24} /> */}
            <p className="sm:text-18-26 text-14-20 font-inter-700 text-[#1A222E]">
              {item?.name}
            </p>
            <Image
              src={ic_arrow_down_filter}
              alt="icon"
              width={16}
              height={16}
              className={`cursor-pointer transition duration-500 ${
                isCategoryExpanded ? "rotate-[180deg]" : ""
              } `}
            />
          </button>
        )}
        {isTime && (
          <div
            className={`${
              isCategoryExpanded ? "flex" : "hidden"
            } items-center gap-1 h-[40px]`}
          >
            <p className="sm:text-16-24 text-14-20  font-inter-500 text-[#1A222E]">
              {key === "DAY_OF_WEEK" ? "Ngày học" : "Khung giờ học"}
            </p>
          </div>
        )}
        <div
          className={clsx(
            isCategoryExpanded ? "flex" : "hidden",
            isThreeColumnMobile ? "flex-row flex-wrap lg:flex-col" : "flex-col"
          )}
        >
          {options.map((el: any, idx: number) => {
            const openOptions = collapse.includes(el.value) || !isShowCollapse;
            const isChecked =
              isShowCheckbox && valueFilterArr.includes(`${el.value}`);
            return (
              <div
                key={idx}
                className={clsx(
                  isThreeColumnMobile ? "w-1/3 lg:w-full" : "w-full"
                )}
              >
                <div
                  className={clsx(
                    "flex items-center justify-between gap-1",
                    isShowCollapse ? "cursor-pointer py-2" : "py-1"
                  )}
                  // onClick={() => {
                  //   if (isShowCollapse) {
                  //     let newCollapse: any[] = []
                  //     if (openOptions) newCollapse = [...collapse].filter((elm: string) => elm !== el.value)
                  //     else newCollapse = [...collapse, el.value]
                  //     setCollapse(newCollapse)
                  //   }
                  // }}
                >
                  <div
                    className={clsx(
                      "text-[#1A222E] flex items-center",
                      isShowCheckbox
                        ? "sm:text-14-20 text-12-16 font-inter-400 cursor-pointer"
                        : "sm:text-16-24 text-14-20  font-inter-500"
                    )}
                    onClick={() => {
                      if (isShowCheckbox) {
                        const newValueArr = isChecked
                          ? valueFilterArr.filter(
                              (it: string) => it !== `${el.value}`
                            )
                          : [...valueFilterArr, `${el.value}`];
                        handleFilter(
                          removeEmptyFields({
                            ...(router.query || {}),
                            [field]:
                              removeDuplicateString(newValueArr).join(","),
                          })
                        );
                      } else {
                        // select all filter
                        const categoryIdsQuery = router.query?.categoryIds
                          ? (router.query?.categoryIds as string)?.split(",")
                          : [];
                        handleFilter({
                          ...(router.query || {}),
                          categoryIds: removeDuplicateString([
                            ...categoryIdsQuery,
                            el.value,
                          ]).join(","),
                        });
                        // open collapse if collapse closed
                        if (isShowCollapse) {
                          const newCollapse: any[] = [...collapse, el.value];
                          setCollapse(newCollapse);
                        }
                      }
                    }}
                  >
                    {isShowCheckbox && renderCheckbox(isChecked)}
                    {key === "RATING" ? (
                      renderStar(el.value || 0)
                    ) : (
                      <span>{el?.title}</span>
                    )}
                  </div>
                  {isShowCollapse && (
                    <Image
                      src={ic_arrow_down_filter}
                      alt="icon"
                      width={16}
                      height={16}
                      className={`cursor-pointer transition duration-500 ${
                        openOptions ? "rotate-[180deg]" : ""
                      }`}
                      onClick={() => {
                        if (isShowCollapse) {
                          let newCollapse: any[] = [];
                          if (openOptions)
                            newCollapse = [...collapse].filter(
                              (elm: string) => elm !== el.value
                            );
                          else newCollapse = [...collapse, el.value];
                          setCollapse(newCollapse);
                        }
                      }}
                    />
                  )}
                </div>
                {openOptions &&
                  !isEmpty(el?.options) &&
                  el?.options.map((v: any, i: number) => {
                    const isSelected = valueFilterArr.includes(`${v.value}`);
                    return (
                      <div
                        className="flex items-center py-[4px] cursor-pointer"
                        key={i}
                        onClick={() => {
                          const newValueArr = isSelected
                            ? valueFilterArr.filter(
                                (it: string) => it !== `${v.value}`
                              )
                            : [...valueFilterArr, `${v.value}`];
                          let newParamsFilter: any = {
                            ...(router.query || {}),
                            [field]:
                              removeDuplicateString(newValueArr).join(","),
                          };
                          if (isCategory) {
                            const valueFilterCategoryStr: string =
                              (router.query?.["categoryIds"] as string) || "";
                            const valueFilterCategoryArr: string[] =
                              valueFilterCategoryStr
                                .split(",")
                                .filter((v) => v);
                            newParamsFilter = {
                              ...newParamsFilter,
                              categoryIds: valueFilterCategoryArr
                                .filter((it: string) => it !== `${el.value}`)
                                .join(","),
                            };
                          }
                          handleFilter(removeEmptyFields(newParamsFilter));
                        }}
                      >
                        {renderCheckbox(isSelected)}
                        <p className="sm:text-14-20 text-12-16 font-inter-400 text-[#1A222E]">
                          {v.title}
                          {!isEmpty(v?.count) &&
                            v?.count > 0 &&
                            ` (${v?.count})`}
                        </p>
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
  const renderDivider = () => {
    return (
      <div className="w-full h-[0.5px] px-3 py-2">
        <div className="h-[0.5px] w-full bg-[#BFBFBF] opacity-40" />
      </div>
    );
  };
  useEffect(() => {
    const result = detectFilter();
    setFilterCount(result.length); // count filter mobile
  }, [router?.query]);
  const detectFilter = () => {
    let result: any = [];
    Object.keys(CATEGORY_INFO).forEach((key: string) => {
      const data = isEmpty(category)
        ? {}
        : (category || []).find((v: any) => v?.key === key) || {};
      const options = data?.options || [];
      const item = CATEGORY_INFO?.[key];
      const field = item?.field;
      const valueFilterStr: string = (router.query?.[field] as string) || "";
      const valueFilterArr: string[] = valueFilterStr
        .split(",")
        .filter((v) => v);
      options.forEach((el: any) => {
        const isChecked = valueFilterArr.includes(`${el.value}`);
        if (isChecked)
          result.push({
            title: key === "RATING" ? renderStar(el?.value || 0) : el?.title,
            value: el.value,
            field,
          });
        if (!isEmpty(el?.options)) {
          el?.options.forEach((v: any) => {
            const isSelected = valueFilterArr.includes(`${v.value}`);
            if (isSelected)
              result.push({ title: v?.title, value: v.value, field });
          });
        }
      });
    });
    if (router.query?.categoryIds) {
      const data = isEmpty(category)
        ? {}
        : (category || []).find((v: any) => v?.key === "CATEGORY") || {};
      const options = data?.options || [];
      const field = "categoryIds";
      const valueFilterStr: string = (router.query?.[field] as string) || "";
      const valueFilterArr: string[] = valueFilterStr
        .split(",")
        .filter((v) => v);
      options.forEach((el: any) => {
        const isChecked = valueFilterArr.includes(`${el.value}`);
        if (isChecked)
          result.push({ title: el?.title, value: el.value, field });
        if (!isEmpty(el?.options)) {
          el?.options.forEach((v: any) => {
            const isSelected = valueFilterArr.includes(`${v.value}`);
            if (isSelected)
              result.push({ title: v?.title, value: v.value, field });
          });
        }
      });
    }
    return result;
  };
  const renderFilterSelected = () => {
    if (isSuggestion || isEmpty(category)) return <></>;
    const result = detectFilter();
    return (
      <>
        <div className="flex items-center justify-between px-3 py-2">
          <p className="sm:text-16-24 text-14-20  font-inter-700 text-[#1A222E]">
            Lọc theo:
          </p>
          <p
            className="text-12-16 sm:text-14-20 font-inter-500 text-[#059341] cursor-pointer"
            onClick={() => router.push({ pathname: router.pathname })}
          >
            Xoá bộ lọc
          </p>
        </div>
        <div className="flex flex-wrap px-3">
          {result.map((el: any, idx: number) => {
            return (
              <div className={clsx("flex items-center gap-1 p-1")} key={idx}>
                <span className="text-14-20 font-inter-400 text-[#1A222E]">
                  {el?.title}
                </span>
                <Image
                  src={ic_close_filer}
                  width={16}
                  height={16}
                  alt=""
                  className="w-4 min-w-[16px] h-4 cursor-pointer"
                  onClick={() => {
                    const valueFilterStr: string =
                      (router.query?.[el?.field] as string) || "";
                    const valueFilterArr: string[] = valueFilterStr
                      .split(",")
                      .filter((v) => v);
                    const newValueArr = valueFilterArr.filter(
                      (it: string) => it !== `${el.value}`
                    );
                    handleFilter(
                      removeEmptyFields({
                        ...(router.query || {}),
                        [el?.field]:
                          removeDuplicateString(newValueArr).join(","),
                      })
                    );
                  }}
                />
              </div>
            );
          })}
        </div>
        {renderDivider()}
      </>
    );
  };
  return (
    <>
      {renderFilterSelected()}
      {renderItem("CATEGORY")}
      {renderDivider()}
      {renderItem("TIME_OF_DAY")}
      {renderItem("DAY_OF_WEEK")}
      {renderDivider()}
      {/* {renderItem('LABEL_COURSE')}
      {renderDivider()} */}
      {renderItem("LABEL_TEACHER")}
      {renderDivider()}
      {/* {renderItem('RATING')}
      {renderDivider()}
      {renderItem('LANGUAGE')}
      {renderDivider()} */}
      {renderItem("AGE_RANGE")}
    </>
  );
};

export default FilterCourseCategory;
