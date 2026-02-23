import Image from "next/image";
import BodyCourseDetail from "./BodyCourseDetail";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { useRouter } from "next/router";
import clsx from "clsx";
import Schedule from "@mfc/pages/account/teaching-plan/schedule";
import { useEffect } from "react";
import {
  AssignmentLessonDetail,
  IntroductionLessonDetail,
} from "./IntroductionLessonDetail";

const LessonDetail = (props: any) => {
  const { courseDetail, courseReviews } = props;
  const router = useRouter();
  const { tab } = router.query;
  const onBack = () => {
    router.push(`/account/digital-classes/${courseDetail?.classId}`);
  };
  const tabs = [
    {
      title: "Nội dung giảng dạy",
      value: "INTRODUCTION",
      element: <IntroductionLessonDetail courseDetail={courseDetail} />,
    },
    {
      title: "Câu hỏi bài tập",
      value: "ASSIGNMENT",
      element: <AssignmentLessonDetail courseDetail={courseDetail} />,
    },
  ];
  useEffect(() => {
    if (!tab) {
      router.push({
        pathname: router.pathname,
        query: { ...router.query, tab: "INTRODUCTION" },
      });
    }
  }, [tab]);
  return (
    <div className="flex flex-col w-full">
      <div className="w-full flex flex-col  container px-4 lg:px-8 mx-auto pb-10">
        <div className={"flex flex-col pt-6 pb-5"}>
          <div className={"flex items-center gap-[8px]"}>
            <button onClick={onBack}>
              <Image
                src={CaretLeft.src}
                alt=""
                className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                width={16}
                height={16}
              />
            </button>
            <span className="text-16-24 md:text-24-32 font-inter-700 text-primary">
              {courseDetail?.title}
            </span>
          </div>
        </div>
        <div className="w-full flex-wrap md:flex-nowrap overflow-auto flex hidden-scroll-bar ">
          {tabs.map((el: any, idx: number) => {
            const isActivated = tab === el.value;
            return (
              <div
                key={idx}
                className={clsx(
                  "whitespace-nowrap  z-10",
                  "w-[193px] cursor-pointer flex items-center justify-center",
                  "text-14-20 lg:text-16-24 tracking-[0.2px] px-2 md:px-2 py-3",
                  isActivated
                    ? "text-[#252EAE] font-inter-500 border-[#252EAE] border-b-[3px]"
                    : "text-black font-inter-500 md:border-[transparent] hover:text-primary border-b-[3px]"
                )}
                onClick={() => {
                  if (tab !== el.value) {
                    router.push(
                      {
                        pathname: router.pathname,
                        query: {
                          ...router.query,
                          tab: el.value,
                        },
                      },
                      undefined,
                      { shallow: true }
                    );
                  }
                }}
              >
                <span>{el.title}</span>
              </div>
            );
          })}
        </div>
        <div className="w-full h-[3px] z-0 translate-y-[-3px] bg-[#f5f5f5]"></div>
        <div className="w-full flex-1 pt-4">
          {tabs.find((el) => el.value === tab)?.element}
        </div>
      </div>
    </div>
  );
};

export default LessonDetail;
