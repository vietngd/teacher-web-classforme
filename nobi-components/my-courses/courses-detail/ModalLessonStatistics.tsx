import BasicDialog from "@mfc/components/common/BasicDialog";
import clsx from "clsx";
import { useState } from "react";
import Lesson from "./lesson/Lesson";
import LessonTable from "./lesson/LessonTable";
import StudentList from "../student-detail/StudentList";
import StudentListInClass from "./StudentListInClass";

const ModalLessonStatistics = ({
  lessons,
  assignments,
  isOpen,
  onClose,
  courseId,
  students,
  handleSelectLesson,
}: {
  lessons: any[];
  assignments: any[];
  isOpen: boolean;
  onClose: () => void;
  courseId: string;
  students: any[];
  handleSelectLesson: Function;
}) => {
  const [statusSelected, setStatusSelected] = useState<string>("lesson");
  const tabs = [
    {
      title: "Thống kê buổi học",
      value: "lesson",
      element: (
        <LessonTable
          courseId={courseId}
          data={lessons}
          assignments={assignments}
          handleSelectLesson={handleSelectLesson}
          onClose={onClose}
        />
      ),
    },
    {
      title: "Danh sách học viên",
      value: "student",
      element: <StudentListInClass items={students} />,
    },
  ];

  return (
    <BasicDialog maxWidth="lg" open={isOpen} handleClose={onClose}>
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
                if (statusSelected !== el.value) setStatusSelected(el.value);
              }}
            >
              <span>{el.title}</span>
            </div>
          );
        })}
      </div>
      <div className="w-full h-[3px] z-0 translate-y-[-3px] bg-gray-200"></div>
      <div className="w-full flex-1 pt-4">
        {tabs.find((el) => el.value === statusSelected)?.element}
      </div>
    </BasicDialog>
  );
};

export default ModalLessonStatistics;
