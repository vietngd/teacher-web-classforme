import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { useState } from "react";

import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import {
  updateDisplayedCommentRates,
  updateStatusCommentRates,
} from "@mfc/helpers/api/myTeacherCourses";
import {
  MyCoursesData,
  MyCoursesItem,
} from "@mfc/helpers/interfaces/myTeacherCourses";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import TableCellHeader from "@mfc/nobi-components/common/table/TableCellHeader";
import TableCellStyled from "@mfc/nobi-components/common/table/TableCellStyled";
import CustomSwitch from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSwitch ";
import { usePaginationData } from "@mfc/nobi-hooks/exchange-points/usePaginationData";
import { useDeleteTeacherCourse } from "@mfc/nobi-hooks/teaching-profile/my-courses/useDeleteTeacherCourse";
import { useSubmitApproval } from "@mfc/nobi-hooks/teaching-profile/my-courses/useSubmitApproval";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import Tooltip from "@mui/material/Tooltip";
import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/router";
import ConfirmReviewPopup from "../components/ConfirmReviewPopup";
import { ReplyPopup } from "./ReplyPopup";
import StatusCell from "./StatusCell";
import { TableCell } from "@mui/material";
import { useTranslations } from "next-intl";

interface Props {
  isAscCreatedDate: boolean;
  data: MyCoursesData | null;
  onSort: Function;
  onGetCourses: Function;
  setValue: Function;
  value: any;
}
const TableCellStickyStyle: any = {
  position: "sticky",
  left: 0,
  background: "#fff",
  zIndex: "10",
  "@media only screen and (min-width: 300px) and (max-width: 1472px)": {
    "&::before": {
      content: '""',
      height: "100%",
      top: 0,
      position: "absolute",
      width: "6px",
      right: "-6px",
      background: "linear-gradient(to left, #F5F5F500, #E9E9E9)",
    },
  },
};

const MyReviewsTable = ({
  isAscCreatedDate,
  data,
  onSort,
  onGetCourses,
  setValue,
  value,
}: Props) => {
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [requestDeleteTeacherCourse] = useDeleteTeacherCourse();
  const [requestSubmitApproval] = useSubmitApproval();

  const [showPopUpStatus, setShowPopUpStatus] = useState<any>({});
  const [dataOpenReply, setDataOpenReply] = useState<any>({});

  const [courseData, setCourseData] = useState<MyCoursesItem>();
  let { changePage, currentData, currentPage, totalPage, totalResult } =
    usePaginationData(data, 10);

  const jumpPage = (page: number) => {
    changePage(page, (currentPage: number) =>
      setValue({ ...value, page: page - 1 })
    ).then((r) => {});
  };

  const handleUpdateDisplay = async (id: string, isDisplayed: boolean) => {
    try {
      await updateDisplayedCommentRates(id, {
        saleFrontDisplayed: isDisplayed,
      });
      dispatch(
        setToast({
          message: `${t("IDS_SUCCESS")}!`,
          type: "success",
          show: true,
        })
      );
      setShowPopUpStatus({});
      onGetCourses();
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
          type: "error",
          show: true,
        })
      );
    }
  };

  const handleCompleteComment = async (id: string, isDisplayed: boolean) => {
    try {
      await updateStatusCommentRates(id);
      dispatch(
        setToast({
          message: `${t("IDS_SUCCESS")}!`,
          type: "success",
          show: true,
        })
      );
      setShowPopUpStatus({});
      onGetCourses();
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
          type: "error",
          show: true,
        })
      );
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {dataOpenReply?.open && (
        <ReplyPopup
          data={dataOpenReply}
          refetch={onGetCourses}
          setOpen={setDataOpenReply}
        />
      )}

      <div className="overflow-y-auto">
        <Table
          size="small"
          className={"table-fixed table-reviews"}
          style={{ borderCollapse: "separate" }}
        >
          {/*----------------------Header Title------------------*/}
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_CONTENT_REVIEW")}
                widthCustom={
                  "w-[410px] !bg-blue-100 !border-[0.5px] !border-l-[1px] !border-t-[1px]"
                }
                sx={{ "&.MuiTableCell-root": { ...TableCellStickyStyle } }}
              />
              <TableCellHeader
                value={t("IDS_OBJECT_NAME")}
                widthCustom={"w-[114px] !border-[0.5px] !border-t-[1px]"}
              />
              <TableCellHeader
                value={t("IDS_REVIEW_PEOPLE")}
                widthCustom={"w-[92px] !border-[0.5px] !border-t-[1px]"}
              />
              <TableCellHeader
                value={t("IDS_FEEDBACK")}
                widthCustom={"w-[183px] !border-[0.5px] !border-t-[1px]"}
              />
              {/* <TableCellHeader
                value={t("IDS_RESPONDENT")}
                align={"left"}
                widthCustom={"w-[92px] !border-[0.5px] !border-t-[1px]"}
              /> */}
              <TableCellHeader
                value={t("IDS_STATUS_ADMIN")}
                widthCustom={"w-[115px] !border-[0.5px !border-t-[1px]"}
              />
              {/* <TableCellHeader
                value={t('IDS_DISPLAY_ON_PAGE')}
                widthCustom={"w-[86px] !border-[0.5px] !border-t-[1px]"}
                align={"left"}
              />
              <TableCellHeader
                value={t('IDS_CONFIRM_COMPLETE')}
                widthCustom={"w-[107px] !border-[0.5px] !border-t-[1px]"}
              /> */}
            </TableRow>
          </TableHead>

          {/*----------------------Content Data------------------*/}
          <TableBody>
            {currentData() && currentData().length
              ? currentData().map((item: any, idx: number) => {
                  const isLast = idx === currentData().length - 1;
                  return (
                    <TableRow key={item.id}>
                      <TableCellStyled
                        classes={`p-2 align-top !border-[0.5px] !border-l-[1px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                        sx={{
                          "&.MuiTableCell-root": { ...TableCellStickyStyle },
                        }}
                      >
                        <div className="flex flex-col gap-[6px]">
                          <div className="text-[#6D6D6D] text-12-16">
                            {format(
                              new Date(item.createdAt),
                              "HH:mm dd/MM/yyyy"
                            )}
                          </div>
                          <div className="flex gap-1 font-inter-500 text-14-18">
                            {t("IDS_POINTS")}:{" "}
                            <div className="flex gap-[2px]">
                              {Array.from(
                                { length: item?.rating || 0 },
                                (_, index) => (
                                  <Image
                                    src={IcStar.src}
                                    alt=""
                                    width={16}
                                    height={16}
                                  />
                                )
                              )}
                            </div>
                          </div>
                          {item?.comment && (
                            <div className="flex gap-1 font-inter-500 text-14-18">
                              <div className="whitespace-nowrap">
                                {t("IDS_COMMENTS")}:{" "}
                              </div>
                              <div
                                className="font-inter-400 text-justify"
                                dangerouslySetInnerHTML={{
                                  __html: item?.comment,
                                }}
                              ></div>
                            </div>
                          )}
                        </div>
                      </TableCellStyled>
                      <TableCellStyled
                        classes={`p-2 align-top !border-[0.5px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                      >
                        <div>{item?.objectName}</div>
                      </TableCellStyled>
                      <TableCellStyled
                        classes={`p-2 align-top !border-[0.5px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                      >
                        <div>{item?.commenterName}</div>
                      </TableCellStyled>
                      <TableCellStyled
                        classes={`p-2 align-top !border-[0.5px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                      >
                        <div className="h-full items-start">
                          {item?.reply ? (
                            <div className="h-full">
                              <div className="text-[#6D6D6D] text-12-16 ">
                                {format(
                                  new Date(item.repliedAt),
                                  "HH:mm dd/MM/yyyy"
                                )}
                              </div>
                              <div className="text-justify">{item?.reply}</div>
                            </div>
                          ) : item?.progressStatus == "COMPLETED" ||
                            item?.progressStatus == "PROCESSED" ? (
                            <div className="bg-black h-[2px] w-[6px]"></div>
                          ) : (
                            <div
                              onClick={() => {
                                setDataOpenReply({
                                  open: true,
                                  item: item,
                                });
                              }}
                              className="cursor-pointer underline text-primary font-inter-500 text-14-18"
                            >
                              {t("IDS_REPLY")}
                            </div>
                          )}
                        </div>
                      </TableCellStyled>
                      {/* <TableCellStyled
                        classes={`p-2 align-top !border-[0.5px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                      >
                        <div>
                          {item?.replierName ? (
                            item?.replierName
                          ) : (
                            <div className="bg-black h-[2px] w-[6px]"></div>
                          )}
                        </div>
                      </TableCellStyled> */}
                      <TableCellStyled
                        classes={`p-2 min-w-[120px] align-top !border-[0.5px] ${
                          isLast && "!border-b-[1px]"
                        }`}
                      >
                        <StatusCell status={item.progressStatus} />
                      </TableCellStyled>
                      {/* <TableCellStyled
                      classes={`p-2 !border-[0.5px] ${isLast && "!border-b-[1px]"
                        }`}
                      align="center"
                    >
                      <Tooltip
                        placement="top"
                        arrow
                        title={item?.displayed ? t('IDS_SHOW') : t('IDS_UNHIDE_REVIEW')}
                      >
                        <div>
                          <CustomSwitch
                            checked={item?.displayed}
                            disable={
                              item?.progressStatus == "COMPLETED" ||
                              item?.progressStatus == "PROCESSED"
                            }
                            onClick={() => {
                              setShowPopUpStatus({
                                open: true,
                                title: t(item?.displayed ? 'IDS_CONFIRM_HIDDEN_COMMENT' : 'IDS_CONFIRM_SHOW_COMMENT'),
                                onAccept: () => {
                                  handleUpdateDisplay(
                                    item?.id,
                                    !item?.displayed
                                  );
                                },
                                cry: !!item?.displayed,
                              });
                            }}
                          />
                        </div>
                      </Tooltip>
                    </TableCellStyled>
                    <TableCellStyled
                      noPadding
                      align="center"
                      classes={`!border-[0.5px] !border-r-[1px] ${isLast && "!border-b-[1px]"
                        }`}
                    >
                      <CustomCheckbox
                        disable={
                          item?.progressStatus == "COMPLETED" ||
                          item?.progressStatus == "PROCESSED"
                        }
                        onClickCheckBox={() => {
                          setShowPopUpStatus({
                            open: true,
                            isMaxW: true,
                            title: t('IDS_REPLY_SUCCESS'),
                            onAccept: () => {
                              handleCompleteComment(
                                item?.id,
                                !item?.displayed
                              );
                            },
                          });
                        }}
                        checkbox={
                          item?.progressStatus == "COMPLETED" ||
                          item?.progressStatus == "PROCESSED"
                        }
                      />
                    </TableCellStyled> */}
                    </TableRow>
                  );
                })
              : null}
          </TableBody>
        </Table>
      </div>
      <CustomPagination
        currentPage={currentPage}
        totalPage={totalPage}
        handleChangePage={jumpPage}
        totalData={totalResult}
        padding={"7px 12px !important"}
      />
      <ConfirmReviewPopup
        showPopUpStatus={showPopUpStatus}
        setShowPopUpStatus={setShowPopUpStatus}
      />
    </div>
  );
};

export default MyReviewsTable;
