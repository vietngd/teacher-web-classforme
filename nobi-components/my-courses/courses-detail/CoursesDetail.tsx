import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import {
  AlertCircle,
  IconLessonStatistics,
} from "@mfc/components/common/Icons";
import {
  Assignment,
  IMyCoursesDetail,
} from "@mfc/helpers/interfaces/my-courses";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import RenderLessonInfo from "@mfc/nobi-components/my-courses/courses-detail/RenderLessonInfo";
import { useGetDetailMyCourses } from "@mfc/nobi-hooks/my-courses/useGetDetailStudentClass";
import { Tooltip } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { AssignmentStatus, LectureStatus, ReportStatus } from "./LectureStatus";
import ModalLessonStatistics from "./ModalLessonStatistics";
import RenderCoursesStatus from "./RenderCoursesStatus";
import RenderWorkingTime from "./RenderWorkingTime";
import TabsAssignment from "./TabsAssignment";

const CoursesDetail = () => {
  const router = useRouter();
  const id = router.query.id as string;
  const lessonId = router.query.lessonId as string;
  const tab = router.query.tab as string;
  const [requestGetDetailMyCourses] = useGetDetailMyCourses();
  const t = useTranslations();
  const [loading, setLoading] = useState<boolean>(true);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [myCoursesDetail, setMyCoursesDetail] = useState<IMyCoursesDetail>();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [lessonSelected, setLessonSelected] = useState<any>();
  const lessonListRef = useRef<HTMLDivElement>(null);

  const handleSelectLesson = (lesson: any) => {
    setLessonSelected(lesson);
    router.push(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          lessonId: lesson.id,
          tab: "mark-assignment",
        },
      },
      undefined,
      { shallow: true }
    );
  };

  const handleSelectLessonFromModal = (lesson: any, tab: string) => {
    if (!lesson || !myCoursesDetail?.lessons?.length) return;

    setLessonSelected(lesson);
    if (lessonListRef.current) {
      let scrollPosition = 0;
      lessonListRef.current.scrollTop = scrollPosition;
    }
    scrollToLesson(lesson.index - 1);

    router.push(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          lessonId: lesson.id,
          tab: tab,
        },
      },
      undefined,
      { shallow: true }
    );
  };

  const scrollToLesson = (selectedIndex: number) => {
    setTimeout(() => {
      if (lessonListRef.current) {
        const lessonItems =
          lessonListRef.current.getElementsByTagName("button");
        let scrollPosition = 0;

        for (let i = 0; i < selectedIndex; i++) {
          const itemHeight =
            lessonItems[i]?.getBoundingClientRect().height || 0;
          const marginBottom = 8;
          scrollPosition += itemHeight + marginBottom;
        }

        lessonListRef.current.scrollTop = scrollPosition;
      }
    }, 100);
  };
  const fetchData = async () => {
    requestGetDetailMyCourses(
      id as string,
      setLoading,
      (data: any) => {
        setMyCoursesDetail(data || {});
        if (Array.isArray(data.assignments)) {
          setAssignments(
            data.assignments.filter((item: any) => {
              return Array.isArray(item.files) && item.files.length > 0;
            })
          );
        }

        if (Array.isArray(data.lessons) && data.lessons.length > 0) {
          let selectedLesson;
          let selectedIndex = 0;

          if (lessonId) {
            selectedIndex = data.lessons.findIndex(
              (lesson: any) => lesson.id == lessonId
            );
            if (selectedIndex !== -1) {
              selectedLesson = data.lessons[selectedIndex];
            }
          }

          if (!selectedLesson) {
            const now = new Date().getTime();
            selectedLesson = data.lessons[0];
            let minDiff = Math.abs(
              new Date(data.lessons[0].workingFrom).getTime() - now
            );

            data.lessons.forEach((lesson: any, index: number) => {
              const diff = Math.abs(
                new Date(lesson.workingFrom).getTime() - now
              );
              if (diff < minDiff) {
                minDiff = diff;
                selectedLesson = lesson;
                selectedIndex = index;
              }
            });
          }

          setLessonSelected(selectedLesson);
          scrollToLesson(selectedIndex);
        }
      },
      () => {}
    ).then((r) => {});
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleCheckAssignmentToMark = (lessonId: string) => {
    const assignment = assignments.find((item) => item.lessonId === lessonId);
    if (!assignment || assignment.status !== "PUBLISHED") return false;
    return assignment.studentSubmissions?.some(
      (submission) =>
        submission.studentAssignment &&
        submission.submissionStatus === "SUBMITTED" &&
        !submission.studentAssignment.score
    );
  };

  const renderBackLink = () => {
    const status = myCoursesDetail?.status;
    let link = "/account/my-courses/all";
    if (status === "IN_PROGRESS") {
      link = "/account/my-courses/in-progress";
    } else if (status === "UPCOMING") {
      link = "/account/my-courses/upcoming";
    } else if (status === "ENDED" || status === "FINISHED") {
      link = "/account/my-courses/completed";
    } else if (status === "PENDING") {
      link = "/account/my-courses/pending";
    } else {
      link = "/account/my-courses/all";
    }
    return (
      <Link href={link}>
        <Image
          src={CaretLeft.src}
          alt=""
          className="w-4 h-4 md:w-6 md:h-6 r-1 md:mr-2 cursor-pointer"
          width={16}
          height={16}
        />
      </Link>
    );
  };

  const LessonItem = ({ lesson, index }: { lesson: any; index: number }) => {
    return (
      <button
        key={lesson.id}
        className={`p-3 flex flex-col gap-2 border hover:shadow-md  ${
          lessonSelected?.id === lesson.id
            ? "border-[#4D67FF]"
            : "border-[#DDE9FF]"
        }`}
        onClick={() => handleSelectLesson(lesson)}
      >
        <div className="flex w-full items-center gap-2 justify-between">
          <RenderCoursesStatus status={lesson.status} />{" "}
          {handleCheckAssignmentToMark(lesson.id) && (
            <Tooltip
              arrow
              componentsProps={{
                tooltip: {
                  sx: {
                    bgcolor: "white",
                    color: "black",
                    "& .MuiTooltip-arrow": {
                      color: "white",
                    },
                  },
                },
              }}
              placement="top"
              title={t("IDS_HAVE_ASSIGNMENT_TO_MARK")}
            >
              <button>
                <AlertCircle />
              </button>
            </Tooltip>
          )}
        </div>
        <div className="flex items-center gap-2 text-left">
          <div
            title={lesson.title}
            aria-label={lesson.title}
            className="text-14-20 text-black font-inter-700 line-clamp-2"
          >
            {lesson.title}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-12-16 text-black font-inter-500 text-left">
            <RenderWorkingTime
              workingFrom={lesson.workingFrom}
              workingTo={lesson.workingTo}
            />
          </div>
          <div className="flex items-center  w-full">
            <div className="text-12-16 text-left font-inter-400 text-[#888888] w-[68px]">
              {t("IDS_LECTURES")}:
            </div>
            <LectureStatus lesson={lesson} />
          </div>
          <div className="flex items-center  w-full">
            <div className="text-12-16 text-left font-inter-400 text-[#888888] w-[68px]">
              {t("IDS_ASSIGNMENTS")}:
            </div>
            <AssignmentStatus
              assignment={assignments.find(
                (item) => item.lessonId === lesson.id
              )}
            />
          </div>
          <div className="flex items-center  w-full">
            <div className="text-12-16 text-left font-inter-400 text-[#888888] w-[68px]">
              {t("IDS_MARK_REPORT")}:
            </div>
            <ReportStatus lesson={lesson} />
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="w-full pb-4 md:pb-3">
      {!loading && (
        <div className={"flex flex-col items-start gap-5"}>
          <div className="flex flex-row items-center">
            {renderBackLink()}
            <div className="text-16-24 md:text-24-32 font-inter-700 text-primary">
              {myCoursesDetail?.name}
            </div>
          </div>

          <div className={"bg-white px-[16px] py-[12px] rounded-[8px] w-full"}>
            {myCoursesDetail && (
              <RenderLessonInfo coursesDetail={myCoursesDetail} />
            )}
          </div>
          <div className="w-full flex gap-5">
            <div className="min-w-[280px] max-w-[280px] h-[528px] bg-white p-3 rounded-[8px] flex flex-col gap-3">
              <div className="text-20-28 font-inter-700 text-primary">
                {t("IDS_LESSON_SP")}{" "}
                <span className="font-inter-500 ">
                  ({myCoursesDetail?.lessons?.length} {t("IDS_LESSON")})
                </span>
              </div>
              {myCoursesDetail?.lessons?.length &&
              myCoursesDetail?.lessons?.length > 0 ? (
                <div
                  ref={lessonListRef}
                  className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1"
                >
                  {myCoursesDetail.lessons.map((lesson, index) => (
                    <LessonItem key={index} lesson={lesson} index={index} />
                  ))}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-16-24 font-inter-500 text-[#252EAE]">
                    {t("IDS_NO_LESSON_FOUND")}
                  </div>
                </div>
              )}
              <ButtonCommon
                title={t("IDS_LESSON_STATISTICS")}
                size={"s"}
                className="lg:w-auto"
                disabled={false}
                bgOnHover={"#059341"}
                buttonType={"primary"}
                onClick={() => {
                  setIsOpenModal(true);
                }}
                endIcon={<IconLessonStatistics />}
              />
            </div>
            <div className="w-full">
              <TabsAssignment
                fetchData={fetchData}
                tab={tab}
                courseId={id}
                students={myCoursesDetail?.students || []}
                assignments={assignments}
                lessonSelected={lessonSelected}
              />
            </div>
          </div>
        </div>
      )}
      <ModalLessonStatistics
        handleSelectLesson={handleSelectLessonFromModal}
        courseId={id}
        students={myCoursesDetail?.students || []}
        assignments={assignments}
        lessons={myCoursesDetail?.lessons || []}
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      />
    </div>
  );
};

export default CoursesDetail;
