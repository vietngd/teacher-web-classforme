import { EXERCISE_STATUS } from "@mfc/helpers/constants/constants";
import StatusCell from "@mfc/nobi-components/common/table/StatusCell";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import RenderFileQuantity from "@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Dispatch, SetStateAction, useState } from "react";
import TextAreaCommon from "@mfc/nobi-components/common/input/TextAreaCommon";

interface Props {
  studentReport: any[];
  validate: any;
  setValidate: Dispatch<SetStateAction<any>>;
  isEdit?: boolean;
  setStudentReport?: Dispatch<SetStateAction<any[]>>;
}

const ReportsTable = ({
  studentReport,
  isEdit,
  setStudentReport,
  validate,
  setValidate,
}: Props) => {
  const t = useTranslations();

  const handleChangeEvaluation = (value: string, index: number) => {
    if (!setStudentReport) return;
    const newStudentReport = [...studentReport];
    if (!newStudentReport[index].report) {
      newStudentReport[index].report = {};
    }
    newStudentReport[index].report.evaluation = value;
    setStudentReport(newStudentReport);
  };

  const handleChangeNote = (value: string, index: number) => {
    if (!setStudentReport) return;
    const newStudentReport = [...studentReport];
    if (!newStudentReport[index].report) {
      newStudentReport[index].report = {};
    }
    newStudentReport[index].report.note = value;
    setStudentReport(newStudentReport);
  };

  return (
    <div className="w-full h-full flex flex-col gap-3">
      <div className="overflow-y-auto">
        <Table size="small" className={"table-fixed"}>
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_FULL_NAME")}
                width="15%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
              />
              <TableCellHeader
                value={t("IDS_GENERAL_ASSESSMENT")}
                width="10%"
                widthCustom={"w-auto px-[8px] py-[12px]"}
                isInfo={isEdit}
                tooltipTitle={
                  <div>
                    {t("IDS_REPORT_INFO_4")} <br /> {t("IDS_REPORT_INFO_5")}{" "}
                    <br /> {t("IDS_REPORT_INFO_6")}
                  </div>
                }
              />
              <TableCellHeader
                value={t("IDS_NOTE")}
                width="15%"
                align="left"
                widthCustom={"w-auto min-w-[120px] px-[8px] py-[12px]"}
                isInfo={isEdit}
                tooltipTitle={<div>{t("IDS_REPORT_INFO_7")}</div>}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {(studentReport || []).map((it: any, idx: number) => {
              return (
                <TableRow key={idx}>
                  <TableCellStyled
                    classes={"p-[8px] justify-start"}
                    align="left"
                  >
                    <div className="text-12-16 font-inter-400 text-black">
                      {it?.name}
                    </div>
                  </TableCellStyled>
                  <TableCellStyled classes={"p-[8px]"} align="left">
                    {isEdit ? (
                      <TextAreaCommon
                        label=""
                        placeholder="Nhập nội dung đánh giá"
                        setData={(value: string) =>
                          handleChangeEvaluation(value, idx)
                        }
                        data={{ evaluation: it?.report?.evaluation || "" }}
                        setValidate={setValidate}
                        validate={validate}
                        required={true}
                        dataAttribute={it?.report?.evaluation || ""}
                        fixedWidth={false}
                        gap="gap-0"
                        rows={2}
                        maxLength={255}
                        isError={validate[`evaluation_${idx}`]}
                        hiddenMsgError={false}
                      />
                    ) : (
                      <div className="text-12-16 font-inter-400 text-black">
                        {it?.report?.evaluation || "-"}
                      </div>
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={"p-[8px]"}>
                    {isEdit ? (
                      <TextAreaCommon
                        rows={2}
                        placeholder="Nhập nội dung nhận xét"
                        label=""
                        required={true}
                        setData={(value: string) =>
                          handleChangeNote(value, idx)
                        }
                        data={{ note: it?.report?.note || "" }}
                        setValidate={setValidate}
                        validate={validate}
                        dataAttribute={it?.report?.note || ""}
                        fixedWidth={false}
                        gap="gap-0"
                        maxLength={255}
                        isError={validate[`note_${idx}`]}
                        hiddenMsgError={false}
                      />
                    ) : (
                      <div className="text-12-16 font-inter-400 text-black">
                        {it?.report?.note || "-"}
                      </div>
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

export default ReportsTable;
