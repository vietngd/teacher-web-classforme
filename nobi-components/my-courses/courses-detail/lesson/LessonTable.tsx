import { LessonItem } from "@mfc/helpers/interfaces/my-courses";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import RenderCoursesStatus from "@mfc/nobi-components/my-courses/courses-detail/RenderCoursesStatus";
import RenderFileQuantity from "@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity";
import RenderWorkingTime from "@mfc/nobi-components/my-courses/courses-detail/RenderWorkingTime";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import moment from "moment/moment";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { AssignmentStatus, LectureStatus } from "../LectureStatus";
import { IconReport, IcReportVideo } from "@mfc/components/common/Icons";
import { daysOfWeekSorted } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import dayjs from "dayjs";
import { Tooltip } from "@mui/material";

interface Props {
  data: Array<LessonItem>;
  courseId: string;
  assignments?: any[];
  handleSelectLesson: Function;
  onClose: Function;
}

const LessonTable = ({
  data,
  courseId,
  assignments,
  handleSelectLesson,
  onClose,
}: Props) => {
  const t = useTranslations();

  const renderWorkingType = (type: "ONLINE" | "OFFLINE" | "SELF_STUDY") => {
    let classes = "",
      text = "";
    if (type === "ONLINE") {
      classes = "bg-[#DFF6E4] text-[#059341]";
      text = t("IDS_LEARN_ONLINE");
    }
    if (type === "OFFLINE") {
      classes = "bg-[#DDE9FF] text-[#2178FB]";
      text = t("IDS_LEARN_OFFLINE");
    }
    if (type === "SELF_STUDY") {
      classes = "bg-[#FFF6E9] text-[#FB9F21]";
      text = t("IDS_FELF_LEARN");
    }
    return (
      <span
        className={`font-inter-500 text-12-16 tracking-[0.2px] px-[8px] py-[2px] rounded-[4px] whitespace-nowrap ${classes}`}
      >
        {text}
      </span>
    );
  };

  const renderActionByVideo = (item: any) => {
    if (!isEmpty(item.videoUrl) || !isEmpty(item.expiredVideoTime)) {
      const isExpired =
        item?.expiredVideoTime &&
        dayjs().isAfter(dayjs(item?.expiredVideoTime).add(1, "day"));
      const tooltipContent = isExpired
        ? `Truy cập video đã hết hạn ${
            item?.expiredVideoTime
              ? dayjs(item?.expiredVideoTime).format("DD/MM/YYYY")
              : ""
          }`
        : "";

      return (
        <Tooltip title={tooltipContent} arrow placement="bottom">
          <button
            onClick={() => {
              if (isExpired) {
                return;
              } else {
                onClose();
                handleSelectLesson(item, "lecture-video");
              }
            }}
            disabled={isExpired}
            className={`inline-flex items-center justify-center gap-[4px] rounded-[4px] py-[4px] px-[8px] min-w-[56px] ${
              isExpired ? "bg-[#F5F5F5] cursor-not-allowed" : "bg-[#ECF3FF]"
            }`}
          >
            <IcReportVideo color={isExpired ? "#888888" : undefined} />
          </button>
        </Tooltip>
      );
    } else {
      return <span>-</span>;
    }
  };

  return (
    <div className="w-full max-h-[600px] flex flex-col gap-4">
      <div className="overflow-y-auto relative">
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_LESSON")}
                widthCustom={"w-[25%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LEARNING_METHOD")}
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LESSON_TIME")}
                widthCustom={"min-w-[120px] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_STATUS")}
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LECTURE")}
                align="center"
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LECTURE_STATUS")}
                widthCustom={"w-[10%] min-w-[130px] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_HOMEWORK")}
                align="center"
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_HOMEWORK_STATUS")}
                widthCustom={"w-[10%] min-w-[120px] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LEARNING_REPORT")}
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
              <TableCellHeader
                value={t("IDS_LECTURE_VIDEO")}
                widthCustom={"w-[10%] px-[8px] py-[12px] bg-white sticky top-0 z-10"}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {data &&
              data.map((item: any) => {
                const fileQuantityMaterial = item?.material?.files?.length || 0;
                const assignmentQuantity =
                  assignments?.find(
                    (assignment: any) => assignment.lessonId === item.id
                  )?.files?.length || 0;
                return (
                  <TableRow key={item.id}>
                    <TableCellStyled align="left" classes={"p-[8px]"}>
                      <button
                        onClick={() => {
                          onClose();
                          handleSelectLesson(item, "mark-assignment");
                        }}
                        className="text-left"
                      >
                        <span
                          // onClick={() => {
                          //   handleShowPopUpLesson(item)
                          // }}
                          className={
                            "font-inter-400 text-14-20 text-primary tracking-[0.2px] text-left cursor-pointer hover:underline"
                          }
                        >
                          {item.title}
                        </span>
                      </button>
                    </TableCellStyled>
                    <TableCellStyled classes={`p-[8px] `}>
                      {renderWorkingType(item.type)}
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <div>
                        {`${moment(item.workingFrom).format("HH:mm")} `}
                        <br />
                        {` ${
                          daysOfWeekSorted[moment(item.workingTo).day()]
                        }, ${moment(item.workingTo).format("DD/MM/YYYY")}`}
                      </div>
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <RenderCoursesStatus status={item.status} />
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <RenderFileQuantity quantity={fileQuantityMaterial} />
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <div>
                        <LectureStatus showTime lesson={item} />
                      </div>
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <RenderFileQuantity quantity={assignmentQuantity} />
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"}>
                      <AssignmentStatus
                        showTime
                        assignment={assignments?.find(
                          (assignment: any) => assignment.lessonId === item.id
                        )}
                      />
                    </TableCellStyled>
                    <TableCellStyled classes={"p-[8px]"} align="center">
                      <button
                        onClick={() => {
                          onClose();
                          handleSelectLesson(item, "learning-report");
                        }}
                      >
                        <div
                          className={
                            "inline-flex items-center justify-center gap-[4px] bg-[#ECF3FF] rounded-[4px] py-[4px] px-[8px] min-w-[56px]"
                          }
                        >
                          <IconReport />
                        </div>
                      </button>
                    </TableCellStyled>
                    <TableCellStyled>
                      <div className={"w-full flex justify-center"}>
                        {renderActionByVideo(item)}
                      </div>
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

export default LessonTable;
