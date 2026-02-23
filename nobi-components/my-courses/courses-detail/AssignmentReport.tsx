import BasicButton from "@mfc/components/common/v3/BasicButton";
import { getReportAssignment, updateReport } from "@mfc/helpers/api/lesson";
import { Lesson } from "@mfc/helpers/interfaces/Lesson";
import TextAreaCommon from "@mfc/nobi-components/common/input/TextAreaCommon";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import ReportsTable from "./ReportsTable";
import ConfirmSaveDraftPopup from "@mfc/nobi-components/teaching-profile/my-courses/components/common/ConfirmSaveDraftPopup";
import ConfirmSavePopup from "@mfc/nobi-components/teaching-profile/my-courses/components/common/ConfirmSavePopup";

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

  return (
    <div className="w-full bg-white rounded-lg h-full flex flex-col gap-6 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1">
          <div className="text-14-20 md:text-24-32 font-inter-700 text-black">
            {t("IDS_LEARNING_REPORT")}
          </div>
          <span className="text-14-20 italic font-inter-400 text-[#454545]">
            {t("IDS_REPORT_CANNOT_BE_EDITED")}
          </span>
        </div>
        {report?.status !== "PUBLISHED" &&
          lessonSelected?.status == "FINISHED" && (
            <div className="flex gap-2">
              {isEdit ? (
                <>
                  <BasicButton
                    size={"md"}
                    color={"green"}
                    variant={"outlined"}
                    onClick={() => {
                      setIsEdit(false);
                      getReport();
                    }}
                  >
                    {t("IDS_CANCEL")}
                  </BasicButton>
                  <BasicButton
                    size={"md"}
                    color={"secondary"}
                    variant={"contained"}
                    onClick={() => handleSave()}
                  >
                    {t("IDS_SAVE")}
                  </BasicButton>
                </>
              ) : (
                <BasicButton
                  size={"md"}
                  color={"secondary"}
                  variant={"contained"}
                  onClick={() => setIsEdit(true)}
                >
                  {t("IDS_EDIT")}
                </BasicButton>
              )}
            </div>
          )}
      </div>
      <div className="flex flex-col gap-2">
        {isEdit ? (
          <TextAreaCommon
            type="vertical"
            label={t("IDS_LEARNING_CONTENT")}
            placeholder={t("IDS_ENTER_NOTE")}
            dataAttribute={content}
            rows={2}
            setData={setContent}
            isError={validate.content}
            data={content}
            isRequired={true}
            isInfo={true}
            tooltipTitle={
              <div>
                {t("IDS_REPORT_INFO_1")} <br /> {t("IDS_REPORT_INFO_2")} <br />{" "}
                {t("IDS_REPORT_INFO_3")}
              </div>
            }
            validate={validate}
            setValidate={setValidate}
            hiddenMsgError={false}
            maxLength={255}
            fontSizePlace="text-12-16"
          />
        ) : (
          <div>
            <div className="text-14-20 font-inter-700 text-primary">
              {t("IDS_LEARNING_CONTENT")}
            </div>
            <div className="text-14-20 font-inter-400 text-[#454545]">
              {report?.content || "-"}
            </div>
          </div>
        )}
      </div>
      <ReportsTable
        validate={validate}
        setValidate={setValidate}
        studentReport={studentReport}
        isEdit={isEdit}
        setStudentReport={setStudentReport}
      />
      <ConfirmSavePopup
        showPopUpStatus={isConfirm}
        setShowPopUpStatus={setIsConfirm}
        title={"Bạn có chắc chắn muốn lưu các thay đổi này không?"}
        subTitle={
          "Chú ý: Báo cáo học tập không thể được chỉnh sửa sau 8:00 sáng tiếp theo"
        }
        onAccept={() => onSave()}
      />
    </div>
  );
};

export default AssignmentReport;
