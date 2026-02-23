import {
  AssignmentClass,
  LessonClass,
} from "@mfc/helpers/interfaces/my-courses";
import FileCell from "@mfc/nobi-components/common/table/FileCell";
import StatusCell from "@mfc/nobi-components/common/table/StatusCell";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/router";
import RenderFileQuantity from "../courses-detail/RenderFileQuantity";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import Image from "next/image";
import { useState } from "react";

interface Props {
  data: Array<LessonClass>;
  title: string;
  id: string | number;
  isOneClass: boolean;
}

const StudentTable = ({ data, title, id, isOneClass }: Props) => {
  const router = useRouter();
  const t = useTranslations();

  const [isOpen, setIsOpen] = useState<boolean>(isOneClass);
  const convertData = () => {
    let newArray: Array<any> = [];
    (data || []).map((lesson: LessonClass, lessonIndex: number) => {
      if (lesson.assignments?.length) {
        lesson.assignments.map(
          (assignment: AssignmentClass, assignmentIndex: number) => {
            newArray.push({
              colum2: lesson.title,
              showColumn2: assignmentIndex === 0,
              rowspan2: lesson.assignments.length,
              colum4: assignment.studentAssignment?.files?.length || "",
              colum5: assignment.submissionStatus || "",
              colum6: assignment.studentAssignment?.score || "",
              colum7: assignment.studentAssignment?.createdAt || "",
              colum8: assignment.studentAssignment?.teacherComment || "",
              assignments: { ...assignment.studentAssignment },
              id: assignment?.studentAssignment?.id || "",
              courseId: router.query.id,
              lessonId: lesson.id,
            });
          }
        );
      } else {
        newArray.push({
          colum2: lesson.title,
          showColumn2: true,
          rowspan2: 1,
          colum4: "",
          colum5: "",
          colum6: "",
          colum7: "",
          colum8: "",
          assignments: {},
          id: "",
          courseId: router.query.id,
          lessonId: lesson.id,
        });
      }
    });
    return newArray;
  };

  return (
    <div
      className={`"w-full h-full flex flex-col ${
        isOpen ? "gap-4" : "gap-0"
      } p-6 bg-white rounded-lg`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between"
      >
        <div className="text-16-24 md:text-20-28 font-inter-700 text-primary">
          {title}
        </div>
        <Image
          src={IcCaretDown.src}
          width={24}
          height={24}
          alt=""
          style={{
            transform: `rotate(${isOpen ? 180 : 0}deg)`,
            transition: "transform 0.2s ease-out",
          }}
          className="cursor-pointer"
        />
      </button>
      <div
        style={{
          maxHeight: isOpen ? "500px" : "0",
          opacity: isOpen ? 1 : 0,
          transition: "all 0.2s ease-out",
        }}
        className="overflow-y-auto"
      >
        <Table size="small" className={"table-fixed"}>
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_LESSON")}
                width="12%"
                widthCustom={"w-[120px] w-auto xxl:w-[180px]"}
              />
              <TableCellHeader
                value={t("IDS_SUBMIT_ASSIGNMENTS")}
                width="12%"
                widthCustom={"w-[84px] xxl:w-[84px]"}
              />
              <TableCellHeader
                value={t("IDS_STATUS")}
                width="6%"
                widthCustom={"w-[140px] xxl:w-[140px]"}
              />
              <TableCellHeader
                value={t("IDS_POINTS")}
                width="6%"
                widthCustom={"w-[73px] xxl:w-[73px]"}
              />
              <TableCellHeader
                value={t("IDS_TEACHER_FEEDBACK")}
                width="16%"
                widthCustom={"w-[272px] w-auto xxl:w-auto"}
              />{" "}
              <TableCellHeader
                value={t("IDS_EXERCISE_FILE")}
                width="15%"
                widthCustom={"w-[120px] xxl:w-[120px] px-[8px] py-[12px]"}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {(convertData() || []).map((it: any, idx: number) => {
              return (
                <TableRow key={idx}>
                  {it.showColumn2 && (
                    <TableCellStyled rowSpan={it.rowspan2}>
                      {it.colum2}
                    </TableCellStyled>
                  )}
                  <TableCellStyled>
                    {it.id ? (
                      <Link
                        href={`/account/my-courses/${id}?lessonId=${it.lessonId}&tab=mark-assignment`}
                      >
                        <FileCell
                          quantity={it.colum4 || 0}
                          onCallBackAction={() => {}}
                        />
                      </Link>
                    ) : (
                      ""
                    )}
                  </TableCellStyled>
                  <TableCellStyled>
                    <StatusCell status={it.colum5 || ""} />
                    {it.colum7 && (
                      <span className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
                        {format(new Date(it.colum7), "HH:MM dd/MM/yyyy")}
                      </span>
                    )}
                  </TableCellStyled>
                  <TableCellStyled>
                    {it?.colum6 ? (
                      <div className={"text-center"}>{`${Math.round(
                        it.colum6
                      )}%`}</div>
                    ) : (
                      ""
                    )}
                  </TableCellStyled>
                  <TableCellStyled>
                    {it.colum8 ? (
                      <div className={`overflow-hidden`}>
                        <p className={"two-line-text"}>{it.colum8}</p>
                      </div>
                    ) : (
                      ""
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={"p-[8px]"}>
                    {it?.assignments?.id ? (
                      <Link
                        href={`/account/my-courses/${id}?lessonId=${it.lessonId}&tab=mark-assignment`}
                      >
                        <RenderFileQuantity
                          quantity={
                            it?.assignments?.suggestionFiles?.length || 0
                          }
                        />
                      </Link>
                    ) : (
                      <RenderFileQuantity
                        quantity={it?.assignments?.suggestionFiles?.length || 0}
                      />
                    )}
                  </TableCellStyled>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default StudentTable;
