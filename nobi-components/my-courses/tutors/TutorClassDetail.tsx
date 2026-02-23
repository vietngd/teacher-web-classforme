import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import RenderWorkingType from "@mfc/nobi-components/my-courses/tutors/RenderWorkingType";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import RenderClassInfo from "@mfc/nobi-components/my-courses/tutors/RenderClassInfo";
import LessonTutorClassDetailTable from "@mfc/nobi-components/my-courses/tutors/LessonTutorClassDetailTable";
import { getTutorClassDetail } from "@mfc/helpers/api/my-courses";
import useMounted from "@mfc/helpers/hooks/useMounted";
import { useTranslations } from "next-intl";
import BasicDropdown from "@mfc/components/common/BasicDropdown";
import clsx from "clsx";
import { IcCaretDownFill } from "@mfc/components/common/Icons";
import SendMessageButton from "@mfc/nobi-components/chat/SendMessageButton";

interface Props {
  classId: string;
}

const OPTIONS = [
  { value: "", label: "Tất cả" },
  { value: "FINISHED", label: "Đã diễn ra" },
  { value: "IN_PROGRESS", label: "Đang diễn ra" },
  { value: "UPCOMING", label: "Sắp diễn ra" },
  { value: "CHANGE", label: "Đổi lịch" },
  { value: "CANCELED", label: "Đã hủy" },
  { value: "PENDING", label: "Chưa diễn ra" },
];

const TutorClassDetail: React.FC<Props> = ({ classId }) => {
  const t = useTranslations();
  const [data, setData] = useState<any>({});
  const isMounted = useMounted();
  const [lessons, setLessons] = useState<any[]>([]);
  const [lessonsRoot, setLessonsRoot] = useState<any[]>([]);
  const [status, setStatus] = useState<string>("");
  console.log("---data---", data);

  async function fetchDetail(_classId: string) {
    try {
      const res = await getTutorClassDetail(_classId);
      const _data = res.data?.data;
      if (_data) {
        setData(_data);
        const { assignments: _assignments, lessons: _lessons } = _data;

        // map assignments
        if (Array.isArray(_assignments) && Array.isArray(_lessons)) {
          const assignmentToObj: any = {};
          for (let i = 0; i < _assignments.length; i++) {
            assignmentToObj[_assignments[i].lessonId] = _assignments[i];
          }
          setLessonsRoot(
            _lessons.map((item) => {
              const assignmentItem = assignmentToObj[item.id];
              if (assignmentItem) {
                return {
                  ...item,
                  studentSubmissions: assignmentItem.studentSubmissions,
                };
              }
              return item;
            })
          );
          setLessons(
            _lessons.map((item) => {
              const assignmentItem = assignmentToObj[item.id];
              if (assignmentItem) {
                return {
                  ...item,
                  studentSubmissions: assignmentItem.studentSubmissions,
                };
              }
              return item;
            })
          );
        }
      }
    } catch (err: any) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (classId) {
      fetchDetail(classId);
    }
  }, [classId]);

  const onChangeStatus = (newStatus: string) => {
    setStatus(newStatus);
    setLessons(() => {
      return lessonsRoot.filter((item) => {
        if (newStatus === "") {
          return true;
        }
        return item.status === newStatus;
      });
    });
  };

  const getStatusLabel = () => {
    const item = OPTIONS.find((opt) => opt.value === status);
    if (item) {
      return item.label;
    }
  };

  const renderBackLink = () => {
    const status = data?.status;
    let link = "/account/my-courses/tutors/in-progress";
    if (status === "IN_PROGRESS") {
      link = "/account/my-courses/tutors/in-progress";
    } else if (status === "UPCOMING") {
      link = "/account/my-courses/tutors/upcoming";
    } else if (status === "ENDED" || status === "FINISHED") {
      link = "/account/my-courses/tutors/completed";
    } else if (status === "PENDING") {
      link = "/account/my-courses/tutors/pending";
    } else {
      link = "/account/my-courses/tutors/all";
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

  return (
    <div className={"flex flex-col gap-[16px]"}>
      <div className={"flex flex-row items-center gap-[8px]"}>
        {renderBackLink()}
        <span
          className={"text-16-24 md:text-24-32 font-inter-700 text-primary"}
        >
          {data?.student?.name}
        </span>
        <span>
          <RenderWorkingType type={data?.classTutor?.teachingType} />
        </span>
        <span className={"ml-auto"}>
          <SendMessageButton uai={data?.student?.uai}>
            <BasicButton variant={"contained"} size={"md"} color={"green"}>
              Gửi tin nhắn
            </BasicButton>
          </SendMessageButton>
        </span>
      </div>

      <div className={"bg-white px-[16px] py-[12px] rounded-[8px] w-full"}>
        <RenderClassInfo data={data} />
      </div>

      <div className={"bg-white px-[16px] py-[12px] rounded-[8px] w-full"}>
        <div className={"flex items-center justify-between mb-[16px]"}>
          <h5
            className={"font-inter-700 text-20-28 text-black tracking-[0.02px]"}
          >
            {t("IDS_LESSONS_CAP")}
          </h5>
          <BasicDropdown
            options={OPTIONS}
            selectedValue={status}
            handleSelect={(item) => onChangeStatus(item.value)}
          >
            <button
              className={clsx(
                "flex items-center justify-between gap-[12px] h-[40px] px-[16px] py-[8px]",
                "border border-[#C2D7FF]",
                "bg-[#ECF3FF]",
                "font-inter-500 text-16-24 text-primary",
                "min-w-[223px]"
              )}
            >
              <span>{getStatusLabel()}</span>
              <span>
                <IcCaretDownFill width={16} height={16} color={"#252EAE"} />
              </span>
            </button>
          </BasicDropdown>
        </div>

        {isMounted && (
          <LessonTutorClassDetailTable
            classId={classId}
            classData={data}
            lessons={lessons}
          />
        )}
      </div>
    </div>
  );
};

export default TutorClassDetail;
