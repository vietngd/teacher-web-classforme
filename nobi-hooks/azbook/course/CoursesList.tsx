import { isEmpty } from "@mfc/helpers/utils/common";
import { Fragment } from "react";
import ScrollHorizontal from "../ScrollHorizontal";
import CourseItem from "./CourseItem";

interface Props {
  data: any[];
  setSearch?: (search: any) => void;
  search?: any;
  showPagination?: boolean;
  showFooterList?: boolean;
  groupInfo?: any;
}

const CoursesList = ({
  data,
  setSearch,
  search,
  showPagination,
  showFooterList,
  groupInfo,
}: Props) => {
  if (showPagination) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full gap-4">
        {data.map((el: any, idx: number) => (
          <Fragment key={idx}>
            <CourseItem
              item={el}
              classes="w-full"
              isLast={idx === data.length - 1}
            />
          </Fragment>
        ))}
      </div>
    );
  }

  if (isEmpty(data)) return null;

  return (
    <>
      <div>
        <ScrollHorizontal
          total={data.length}
          elementId={`scroll_course_${groupInfo?.code}`}
          widthItem={252}
        >
          {data.map((el: any, idx: number) => (
            <Fragment key={idx}>
              <CourseItem
                item={el}
                classes="min-w-[252px] w-[252px] md:w-[252px]"
                isLast={idx === data.length - 1}
              />
            </Fragment>
          ))}
        </ScrollHorizontal>
      </div>

      {showFooterList && (
        <div className="flex flex-col justify-center gap-4 py-2 sm:py-[8px]">
          <div className="text-16-24 sm:text-28-40 font-inter-700 text-center">
            Chưa thấy khoá học phù hợp với bạn?
          </div>
          <div className="text-14-20 sm:text-16-22 font-inter-400 text-center">
            Vui lòng cho chúng tôi biết khoá học mong muốn của bạn. Chúng tôi
            thường xuyên tổ chức các khoá học mới dựa trên nhu cầu của học viên.
          </div>
          <div className="flex justify-center">
            <button className="bg-[#FFC32B] text-14-18 sm:text-16-24 px-4 py-2 rounded-lg">
              Yêu cầu khoá học
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CoursesList;
