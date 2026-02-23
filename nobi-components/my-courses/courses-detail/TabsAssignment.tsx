import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import AssignmentLecture from "./AssignmentLecture";
import AssignmentMarking from "./AssignmentMarking";
import AssignmentReport from "./AssignmentReport";
import AssignmentVideo from "./AssignmentVideo";

const TabsAssignment = ({
  tab,
  assignments,
  lessonSelected,
  courseId,
  students,
  fetchData,
}: {
  tab: string;
  assignments: any[];
  lessonSelected: any;
  courseId: string;
  students: any[];
  fetchData: () => void;
}) => {
  const router = useRouter();
  const t = useTranslations("");
  const [statusSelected, setStatusSelected] = useState<string>(tab);
  const tabs = [
    {
      title: t("IDS_MARK_ASSIGNMENT"),
      value: "mark-assignment",
      element: (
        <AssignmentMarking
          fetchData={fetchData}
          assignments={assignments}
          lessonSelected={lessonSelected}
          courseId={courseId}
        />
      ),
    },
    {
      title: t("IDS_LECTURE_ASSIGNMENT"),
      value: "lecture-assignment",
      element: (
        <AssignmentLecture
          lessonId={lessonSelected?.id}
          fetchData={fetchData}
        />
      ),
    },
    {
      title: t("IDS_LEARNING_REPORT"),
      value: "learning-report",
      element: (
        <AssignmentReport
          fetchData={fetchData}
          assignments={assignments}
          lessonSelected={lessonSelected}
          courseId={courseId}
        />
      ),
    },
    {
      title: t("IDS_LECTURE_VIDEO"),
      value: "lecture-video",
      element: (
        <AssignmentVideo
          fetchData={fetchData}
          assignments={assignments}
          lessonSelected={lessonSelected}
          courseId={courseId}
        />
      ),
    },
  ];
  useEffect(() => {
    if (tabs.find((el) => el.value === tab)) {
      setStatusSelected(tab);
    } else {
      setStatusSelected("mark-assignment");
    }
  }, [tab]);
  return (
    <div className="w-full h-full flex flex-col">
      <div className="w-full flex-wrap md:flex-nowrap overflow-auto flex hidden-scroll-bar ">
        {tabs.map((el: any, idx: number) => {
          const isActivated = statusSelected === el.value;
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
                if (statusSelected !== el.value) {
                  setStatusSelected(el.value);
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
        {tabs.find((el) => el.value === statusSelected)?.element}
      </div>
    </div>
  );
};

export default TabsAssignment;
