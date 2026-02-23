import ArrowCollapseIcon from "@mfc/assests/icons/cources/CaretDown.svg";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface CourseDetail {
  description?: string;
  lessons?: Array<{
    id: string | number;
    name: string;
    description?: string;
  }>;
}

interface BodyCourseDetailProps {
  courseDetail?: CourseDetail;
}

const BodyCourseDetail = (props: BodyCourseDetailProps) => {
  const { courseDetail } = props;
  const router = useRouter();
  const { tab, id } = router.query;
  const lessons = courseDetail?.lessons || [];
  const [collapse, setCollapse] = useState<any[]>([]);
  const [isMore, setMore] = useState(false);
  const t = useTranslations();
  const [isShowMore, setIsShowMore] = useState(false);

  useEffect(() => {
    if (lessons.length > 0) {
      setCollapse(lessons.map((el) => el.id));
    }
  }, [lessons]);

  const Introduction = () => {
    return (
      <div className="flex flex-col gap-3 text-[#1A222E]">
        <div className="text-20-28   break-word font-inter-800 tracking-[0.2px]">
          Giới thiệu về khoá học
        </div>
        <div
          className={`text-16-24 break-word font-inter-400 tracking-[0.2px] ${
            isShowMore ? "line-clamp-none" : "line-clamp-6"
          }`}
          dangerouslySetInnerHTML={{ __html: courseDetail?.description || "" }}
        ></div>
        {courseDetail?.description && courseDetail.description.length > 100 && (
          <div
            className="flex flex-col gap-3 text-16-24 font-inter-500 tracking-[0.2px] text-[#4D67FF] cursor-pointer"
            onClick={() => setIsShowMore(!isShowMore)}
          >
            {isShowMore ? t("IDS_VIEW_LESS") : t("IDS_VIEW_MORE")}
          </div>
        )}
      </div>
    );
  };
  const Schedule = () => {
    return (
      <div className="flex flex-col gap-3 text-[#1A222E]">
        <div className="text-20-28   break-word font-inter-800 tracking-[0.2px]">
          Chi tiết chương trình học
        </div>
        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-4 gap-2 justify-between flex-wrap">
            {lessons.map((el: any, idx: number) => {
              const isOpened = collapse.includes(el?.id);
              const hasContent = !isEmpty(el?.description);
              if (!isMore && idx >= 6) return null;
              return (
                <div
                  key={idx}
                  style={{
                    boxShadow: "0px 4px 4px 0px #00000040",
                  }}
                  className={`items-start flex justify-between px-3 py-2 lg:px-6 rounded-lg bg-white cursor-pointer`}
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentPath = router.asPath.split("?")[0];
                    router.push(`${currentPath}/${el?.id}`);
                  }}
                >
                  <div className="flex flex-col gap-2">
                    <div className="text-14-20 sm:text-16-24 font-inter-700 break-word">
                      {el?.title}
                    </div>
                    {isOpened && hasContent && (
                      <div className="flex items-center gap-4 flex-wrap">
                        <div
                          className="text-14-20 font-inter-400 custom-course-features break-word text-justify"
                          dangerouslySetInnerHTML={{ __html: el?.description }}
                        />
                      </div>
                    )}
                  </div>
                  {hasContent && (
                    <span
                      className={`cursor-pointer  ${
                        !isOpened ? "" : "rotate-180"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isOpened)
                          setCollapse((prevCollapse) =>
                            prevCollapse.filter((v) => v !== el?.id)
                          );
                        else
                          setCollapse((prevCollapse) => [
                            ...prevCollapse,
                            el?.id,
                          ]);
                      }}
                    >
                      <Image
                        src={ArrowCollapseIcon.src}
                        width={24}
                        height={24}
                        alt="icon"
                        className="min-w-[24px]"
                      />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {lessons.length > 6 && (
            <div
              className="w-full flex cursor-pointer gap-1"
              onClick={() => setMore(!isMore)}
            >
              <div className="font-inter-500 text-[#4D67FF] text-16-24">
                {" "}
                {!isMore ? "Xem thêm" : "Rút gọn"}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col container px-4 lg:px-8 mx-auto pt-10 pb-8">
      <div className="flex flex-col max-w-[660px]">
        {tab === "SCHEDULE" ? <Schedule /> : <Introduction />}
      </div>
    </div>
  );
};

export default BodyCourseDetail;
