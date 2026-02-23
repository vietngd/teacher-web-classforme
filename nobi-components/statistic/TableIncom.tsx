import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import { getMyLessonIncome } from "@mfc/helpers/api/teacher";
import moment from "moment";
import RenderCoursesStatus from "@mfc/nobi-components/my-courses/courses-detail/RenderCoursesStatus";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import dayjs, { Dayjs } from "dayjs";
import { formatPrice } from "@mfc/helpers/utils/common";

interface Props {
  date: Dayjs;
}

const TableIncom = ({ date }: Props) => {
  const t = useTranslations();
  const [data, setData] = useState<{ items: any[]; total: number }>({
    items: [],
    total: 0,
  });
  const [paging, setPaging] = useState<{ page: number; size: number }>({
    page: 0,
    size: 10,
  });
  const totalPage = Math.ceil(data.total / 10);

  useEffect(() => {
    async function fetchMyLessonIcome() {
      try {
        const res = await getMyLessonIncome({
          month: dayjs(date).format("YYYY-MM"),
          ...paging,
        });
        if (res.data.code === "success") {
          setData(res.data.data);
        }
      } catch (err: any) {
        console.log("--err--", err);
      }
    }

    fetchMyLessonIcome();
  }, [date, paging]);

  return (
    <div className={clsx("overflow-y-auto", "bg-white", "p-4 rounded-[8px]")}>
      <Table
        size="small"
        className={"table-fixed table-reviews  min-w-[900px]"}
        style={{ borderCollapse: "separate" }}
      >
        <TableHead>
          <TableRow>
            <TableCellHeader value={t("IDS_TIME")} widthCustom={"w-[15%]"} />
            <TableCellHeader
              value={t("IDS_LESSON")}
              widthCustom={"w-[15%] !border-[0.5px] !border-t-[1px]"}
            />
            <TableCellHeader
              value={t("IDS_COURSES")}
              widthCustom={"w-[15%] !border-[0.5px] !border-t-[1px]"}
            />
            <TableCellHeader
              value={"Số giờ dạy"}
              widthCustom={"w-[10%] !border-[0.5px] !border-t-[1px]"}
            />
            <TableCellHeader
              value={t("IDS_STATUS")}
              widthCustom={"w-[10%] !border-[0.5px !border-t-[1px]"}
            />
            <TableCellHeader
              value={t("IDS_INCOME")}
              widthCustom={"w-[10%] !border-[0.5px !border-t-[1px]"}
            />
            <TableCellHeader
              value={t("IDS_NOTE")}
              widthCustom={"w-[25%] !border-[0.5px !border-t-[1px]"}
            />
          </TableRow>
        </TableHead>
        <TableBody>
          {Array.isArray(data.items) &&
            data.items.map((item) => {
              return (
                <TableRow key={item.id}>
                  {/*<TableCellStyled>19:40 - 20:40 19/06/2024</TableCellStyled>*/}
                  <TableCellStyled>
                    {moment(item.workingFrom).format("HH:mm")} -{" "}
                    {moment(item.workingTo).format("HH:mm DD/MM/YYYY")}
                  </TableCellStyled>
                  <TableCellStyled>{item.lessonName}</TableCellStyled>
                  <TableCellStyled>{item.className}</TableCellStyled>
                  <TableCellStyled>{item.hours}</TableCellStyled>
                  <TableCellStyled>
                    <RenderCoursesStatus status={item.lessonStatus} />
                  </TableCellStyled>
                  <TableCellStyled>
                    {formatPrice(item.income || 0)}
                  </TableCellStyled>
                  <TableCellStyled>{item.note}</TableCellStyled>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>

      <div className={"mt-2"}>
        <CustomPagination
          currentPage={paging.page + 1}
          totalPage={totalPage}
          handleChangePage={(newPage: number) => {
            setPaging((prevState) => ({ ...prevState, page: newPage - 1 }));
          }}
          cancelScroll={true}
          totalData={data.items.length}
        />
      </div>
    </div>
  );
};

export default TableIncom;
