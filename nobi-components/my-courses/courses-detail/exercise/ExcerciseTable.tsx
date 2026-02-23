import { EXERCISE_STATUS } from "@mfc/helpers/constants/constants";
import {
  Assignment,
  StudentSubmission,
} from "@mfc/helpers/interfaces/my-courses";
import StatusCell from "@mfc/nobi-components/common/table/StatusCell";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import RenderFileQuantity from "@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity";
import LessonPopUp from "@mfc/nobi-components/my-courses/popup/LessonPopUp";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import clsx from "clsx";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useState } from "react";
import FilesPreviewAndMark from "../lesson/FilesPreviewAndMark";

interface StudentAssignment {
  id?: number;
  files?: any[];
  score?: number;
  teacherComment?: string;
  teacherSuggestion?: string;
  submitAt?: string;
}

interface AssignmentConvertData {
  showColumn: boolean;
  rowspan: number;
  name: string;
  lessonTitle: string;
  endAt: string;
  studentName: string;
  files: Array<any>;
  submitStatus: string;
  score: number | null;
  createdAt: string;
  teacherComment: string;
  teacherSuggestion: string;
  student: any;
  studentAssignment: StudentAssignment;
}

interface Props {
  data: Assignment | undefined;
  fetchData: () => void;
}

const ExerciseTable = ({ data, fetchData }: Props) => {
  const router = useRouter();
  const { assignment, id: courseId } = router.query;
  const t = useTranslations();
  const [showPopUpLesson, setShowPopUpLesson] = useState<boolean>(false);
  const [showPreview, setShowPreview] = useState<{
    show: boolean;
    title: string;
    data: any;
    files: any[];
  }>({
    show: false,
    title: "",
    data: null,
    files: [],
  });
  const [myLesson, setMyLesson] = useState<AssignmentConvertData | null>(null);

  const onClosePopup = () => {
    setShowPopUpLesson(false);
  };

  const handlePreviewStudent = (student: StudentSubmission) => {
    setShowPreview({
      show: true,
      title: data?.name || "",
      data: student,
      files: student?.studentAssignment?.files || [],
    });
  };

  return (
    <div className="w-full h-full flex flex-col gap-3">
      <div className="overflow-y-auto">
        <Table size="small" className={"table-fixed"}>
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_STUDENTS_CAP")}
                width="15%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_SUBMIT_ASSIGNMENTS")}
                width="10%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_STATUS")}
                width="15%"
                align="left"
                widthCustom={"w-auto min-w-[120px] px-[8px] py-[12px]"}
              />
              <TableCellHeader
                align="center"
                value={t("IDS_PASS_PERCENTAGE")}
                width="10%"
                widthCustom={"px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_TEACHER_FEEDBACK")}
                width="25%"
                widthCustom={" px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_EXERCISE_FILE")}
                width="15%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_MARK")}
                width="10%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {(data?.studentSubmissions || []).map(
              (it: StudentSubmission, idx: number) => {
                const isMarked =
                  it?.submissionStatus == EXERCISE_STATUS.SUBMITTED ||
                  it?.submissionStatus == EXERCISE_STATUS.SUBMIT_LATE;
                return (
                  <TableRow key={idx}>
                    <TableCellStyled classes={"p-[8px]"}>
                      <div
                        className={clsx(
                          "font-inter-400 text-14-20 text-primary",
                          {
                            "hover:underline cursor-pointer":
                              it?.studentAssignment?.id,
                          }
                        )}
                      >
                        {it?.studentAssignment?.id ? (
                          <button
                            className="text-left text-primary hover:underline"
                            onClick={() => handlePreviewStudent(it)}
                          >
                            {it?.student?.name}
                          </button>
                        ) : (
                          <span>{it?.student?.name}</span>
                        )}
                      </div>
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      {it?.studentAssignment?.id ? (
                        <button
                          className="text-primary hover:underline"
                          onClick={() => handlePreviewStudent(it)}
                        >
                          <RenderFileQuantity
                            quantity={it?.studentAssignment?.files?.length || 0}
                          />
                        </button>
                      ) : (
                        <RenderFileQuantity
                          quantity={it?.studentAssignment?.files?.length || 0}
                        />
                      )}
                    </TableCellStyled>
                    <TableCellStyled
                      classes={"p-[8px] justify-start"}
                      align="left"
                    >
                      <div>
                        <StatusCell status={it?.submissionStatus || ""} />
                        {(it?.submissionStatus == EXERCISE_STATUS.SUBMITTED ||
                          it?.submissionStatus ==
                            EXERCISE_STATUS.SUBMIT_LATE) && (
                          <div className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
                            {dayjs(it?.studentAssignment?.submitAt).format(
                              "HH:mm DD/MM/YYYY"
                            )}
                          </div>
                        )}
                      </div>
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"} align="center">
                      {it?.studentAssignment?.score === 0 ? (
                        <div className={" w-full text-center"}>{`${Math.round(
                          it?.studentAssignment?.score
                        )}%`}</div>
                      ) : it?.studentAssignment?.score ? (
                        <div className={"text-center w-full"}>{`${Math.round(
                          it?.studentAssignment?.score
                        )}%`}</div>
                      ) : (
                        ""
                      )}
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      {it?.studentAssignment?.teacherComment ? (
                        <div className="overflow-hidden">
                          <p className={"two-line-text"}>
                            {it?.studentAssignment?.teacherComment}
                          </p>
                        </div>
                      ) : (
                        <div className={"text-center"}>
                          <span>-</span>
                        </div>
                      )}
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      {it?.studentAssignment?.id ? (
                        <button
                          className="text-primary hover:underline"
                          onClick={() => handlePreviewStudent(it)}
                        >
                          <RenderFileQuantity
                            quantity={
                              it?.studentAssignment?.suggestionFiles?.length ||
                              0
                            }
                          />
                        </button>
                      ) : (
                        <RenderFileQuantity
                          quantity={
                            it?.studentAssignment?.suggestionFiles?.length || 0
                          }
                        />
                      )}
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <button
                        onClick={() => {
                          setShowPreview({
                            show: true,
                            title: data?.name || "",
                            data: it,
                            files: it?.studentAssignment?.files || [],
                          });
                        }}
                        disabled={!isMarked}
                        className={`text-12-16 p-1 rounded h-6 font-inter-400 ${
                          !isMarked
                            ? "bg-[#B0B0B0] text-white"
                            : "bg-[#4D67FF] text-white"
                        }`}
                      >
                        {t("IDS_MARK")}
                      </button>
                    </TableCellStyled>
                  </TableRow>
                );
              }
            )}
          </TableBody>
        </Table>
      </div>
      <LessonPopUp
        title={myLesson?.lessonTitle || ""}
        files={myLesson?.files || []}
        showPopUp={showPopUpLesson}
        onClose={onClosePopup}
      />
      <FilesPreviewAndMark
        show={showPreview.show}
        onClose={() => {
          fetchData();
          setShowPreview({
            show: false,
            title: "",
            data: null,
            files: [],
          });
        }}
        data={showPreview.data}
        title={showPreview.title}
        btnTitle={t("IDS_PREVIEW_LECTURE")}
        files={showPreview.files}
      />
    </div>
  );
};

export default ExerciseTable;
