import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { getReportAssignment, updateReport } from "@mfc/helpers/api/lesson";
import { Lesson } from "@mfc/helpers/interfaces/Lesson";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

const AssignmentReport = ({
  assignments,
  lessonSelected,
  courseId,
  fetchData,
}: {
  assignments: any[];
  lessonSelected: Lesson;
  courseId: string;
  fetchData: () => void;
}) => {
  const dispatch = useAppDispatch();
  const t = useTranslations("");
  const [report, setReport] = useState<any>(null);
  const [studentReport, setStudentReport] = useState<any[]>([]);
  const [isEdit, setIsEdit] = useState(false);
  const [content, setContent] = useState("");
  const [validate, setValidate] = useState<any>({});
  const [isConfirm, setIsConfirm] = useState(false);

  const getReport = async () => {
    try {
      const response = await getReportAssignment(lessonSelected?.id);
      if (response?.data?.data) {
        setReport(response?.data?.data);
        setContent(response?.data?.data?.content || "");

        setStudentReport(
          response?.data?.data?.students?.map((student: any) => ({
            ...student,
            report: response?.data?.data?.details?.find(
              (item: any) => item?.user?.id == student?.id
            ),
          }))
        );
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  const handleSave = async () => {
    try {
      let hasError = false;
      let newValidate = { ...validate };

      // Check content
      if (!content) {
        hasError = true;
        newValidate.content = true;
      }

      // Check student reports
      studentReport.forEach((student, index) => {
        if (!student.report?.evaluation) {
          hasError = true;
          newValidate[`evaluation_${index}`] = true;
        }
        if (!student.report?.note) {
          hasError = true;
          newValidate[`note_${index}`] = true;
        }
      });

      if (hasError) {
        setValidate(newValidate);
        dispatch(
          setToast({
            message: t("IDS_PLEASE_CHECK_REQUIRED_FIELDS"),
            type: "error",
            show: true,
          })
        );
        return;
      }
      setIsConfirm(true);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || "Có lỗi xảy ra",
          type: "error",
          show: true,
        })
      );
    }
  };

  const onSave = async () => {
    try {
      const details = studentReport.map((student) => ({
        id: student.report?.id,
        evaluation: student.report?.evaluation || "",
        note: student.report?.note || "",
        userId: student.id,
      }));
      await updateReport({
        lessonId: lessonSelected.id,
        content: content,
        details: details,
      });
      setIsEdit(false);
      getReport();
      dispatch(
        setToast({
          message: "Cập nhật thành công",
          type: "success",
          show: true,
        })
      );
      setIsConfirm(false);
      fetchData();
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || "Có lỗi xảy ra",
          type: "error",
          show: true,
        })
      );
    }
  };

  useEffect(() => {
    if (lessonSelected?.id) {
      getReport();
    }
  }, [lessonSelected]);

  useEffect(() => {
    setValidate({});
  }, [content, studentReport]);

  const isYoutubeUrl = (url: string) => {
    return url?.includes("youtube.com") || url?.includes("youtu.be");
  };

  const renderVideoPlayer = () => {
    const videoUrl = lessonSelected?.videoUrl || "";
    const isExpired =
      lessonSelected?.expiredVideoTime &&
      dayjs().isAfter(dayjs(lessonSelected?.expiredVideoTime).add(1, "day"));

    if (!videoUrl || isExpired) {
      return (
        <div className="w-full flex flex-col gap-2">
          <div
            className={"px-6 md:px-[80px]  flex flex-col items-center gap-3"}
          >
            <Image
              src={IcBirdMac.src}
              alt={""}
              width={160}
              height={160}
              className={"w-[100px] h-[100px] md:w-[160px] md:h-[160px]"}
            />
            <div
              className={
                "md:flex md:flex-col text-center items-center font-inter-700 text-16-24 md:text-20-28"
              }
            >
              <span>
                {isExpired ? t("IDS_VIDEO_EXPIRED") : t("IDS_NO_VIDEO_LESSON")}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return (
      <ReactPlayer
        url={videoUrl}
        width="100%"
        height="auto"
        controls
        config={{
          youtube: {
            playerVars: { showinfo: 1 },
          },
        }}
        className="aspect-video"
      />
    );
  };

  return (
    <div className="w-full bg-white rounded-lg h-full flex flex-col gap-6 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1">
          <div className="text-14-20 md:text-24-32 font-inter-700 text-black">
            {t("IDS_LECTURE_VIDEO")}
          </div>
        </div>
        {lessonSelected?.expiredVideoTime && (
          <span className="text-14-20  font-inter-400 text-[#454545]">
            {t("IDS_ACCESS_TIME_VIDEO")}:{" "}
            <span className="text-black">
              {dayjs(lessonSelected?.expiredVideoTime).format("DD/MM/YYYY")}
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">{renderVideoPlayer()}</div>
    </div>
  );
};

export default AssignmentReport;
