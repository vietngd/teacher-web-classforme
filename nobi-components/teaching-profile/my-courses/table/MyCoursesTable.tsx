import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCellHeader from "../../../common/table/TableCellHeader";
import TableCellStyled from "../../../common/table/TableCellStyled";
import IcSortAscending from "@mfc/assests/icons/ic_sort_ascending.svg";
import Image from "next/image";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import { format } from "date-fns";
import { usePaginationData } from "@mfc/nobi-hooks/exchange-points/usePaginationData";
import {
  MyCoursesData,
  MyCoursesItem,
} from "@mfc/helpers/interfaces/myTeacherCourses";
import StatusCell from "./StatusCell";
import ActionCell from "./ActionCell";
import DeleteCoursePopup from "@mfc/nobi-components/teaching-profile/my-courses/components/common/DeleteCoursePopup";
import { useDeleteTeacherCourse } from "@mfc/nobi-hooks/teaching-profile/my-courses/useDeleteTeacherCourse";
import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useSubmitApproval } from "@mfc/nobi-hooks/teaching-profile/my-courses/useSubmitApproval";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

interface Props {
  isAscCreatedDate: boolean;
  data: MyCoursesData | null;
  onSort: Function;
  onGetCourses: Function;
}

const MyCoursesTable = ({
  isAscCreatedDate,
  data,
  onSort,
  onGetCourses,
}: Props) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [requestDeleteTeacherCourse] = useDeleteTeacherCourse();
  const [requestSubmitApproval] = useSubmitApproval();
  const t = useTranslations();
  const [showPopUpStatus, setShowPopUpStatus] = useState<boolean>(false);
  const [courseData, setCourseData] = useState<MyCoursesItem>();
  let { changePage, currentData, currentPage, totalPage, totalResult } =
    usePaginationData(data, 10);

  const jumpPage = (page: number) => {
    changePage(page, (currentPage: number) =>
      onGetCourses(currentPage - 1)
    ).then((r) => {});
  };

  const handleDeleteCourse = (item: any) => {
    setShowPopUpStatus(true);
    setCourseData(item);
  };

  const onAcceptDelete = () => {
    if (courseData?.id) {
      requestDeleteTeacherCourse(
        courseData.id,
        () => {},
        (res: any) => {
          dispatch(
            setToast({
              message: res?.message,
              type: "success",
              show: true,
            })
          );
          setShowPopUpStatus(false);
          changePage(0, (currentPage: number) =>
            onGetCourses(currentPage - 1)
          ).then((r) => {});
        },
        (error: any) => {
          dispatch(
            setToast({
              message: error?.data?.message,
              type: "error",
              show: true,
            })
          );
        }
      ).then((r) => {});
    }
  };

  const onSubmitApproval = (id: number) => {
    requestSubmitApproval(
      id,
      () => {},
      (res: any) => {
        dispatch(
          setToast({
            message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
            type: "success",
            show: true,
          })
        );
        onGetCourses(0);
      },
      (error: any) => {
        dispatch(
          setToast({
            message: error?.data?.message,
            type: "error",
            show: true,
          })
        );
      }
    ).then((r) => {});
  };

  const onViewSubmissionsHistory = (id: number) => {
    router.push(
      `/account/teaching-profile/my-courses/submissions-history/${id}`
    );
  };

  const onCopyData = (id: number) => {
    router.push(`/account/teaching-profile/my-courses/copy/${id}`);
  };

  const onEditData = (id: number) => {
    router
      .push({
        pathname: `/account/teaching-profile/my-courses/edit/${id}`,
      })
      .then((r) => {});
  };

  const onViewDetail = (id: number) => {
    router
      .push({
        pathname: `/account/teaching-profile/my-courses/view-detail/${id}`,
      })
      .then((r) => {});
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-y-auto">
        <Table size="small" className={"table-fixed"}>
          {/*----------------------Header Title------------------*/}
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t("IDS_COURSE_NAME")}
                widthCustom={"w-[226px] md:w-auto"}
                width={"50%"}
              />
              <TableCellHeader
                value={t("IDS_COURSES_TIME")}
                widthCustom={"w-[162px] md:w-[180px]"}
                width={"18%"}
                align={"center"}
              >
                <div className={"flex flex-row items-center justify-between"}>
                  <p>{t("IDS_LAST_UPDATE")} </p>
                  <Image
                    onClick={() => onSort()}
                    src={IcSortAscending.src}
                    alt={""}
                    width={16}
                    height={16}
                    className={`w-[16px] h-[16px] cursor-pointer ml-1 ${
                      isAscCreatedDate ? "" : "rotate-180"
                    }`}
                  />
                </div>
              </TableCellHeader>
              <TableCellHeader
                value={t("IDS_STATUS")}
                align={"left"}
                widthCustom={"w-[152px] md:w-[172px]"}
                width={"18%"}
              />
              <TableCellHeader
                value={t("IDS_ACTIONS")}
                widthCustom={"w-[90px] md:w-[125px]"}
                width={"14%"}
                align={"center"}
              />
            </TableRow>
          </TableHead>

          {/*----------------------Content Data------------------*/}
          <TableBody>
            {currentData() && currentData().length
              ? currentData().map((item: MyCoursesItem) => (
                  <TableRow key={item.id}>
                    <TableCellStyled>
                      <div
                        className="!text-primary cursor-pointer"
                        onClick={() => {
                          router.push({
                            pathname: `/account/teaching-profile/my-courses/view-detail/${item.id}`,
                          });
                        }}
                      >
                        {item.name}
                      </div>
                    </TableCellStyled>
                    <TableCellStyled>
                      {item.updatedAt ? (
                        <div className={"text-center"}>
                          {format(new Date(item.updatedAt), "HH:mm dd/MM/yyyy")}
                        </div>
                      ) : (
                        <div className={"text-center"}>
                          <span>-</span>
                        </div>
                      )}
                    </TableCellStyled>
                    <TableCellStyled>
                      <StatusCell status={item.status} />
                    </TableCellStyled>
                    <TableCellStyled noPadding>
                      <ActionCell
                        item={item}
                        onDelete={handleDeleteCourse}
                        onSubmitApproval={(id: number) => {
                          onSubmitApproval(id);
                        }}
                        onCopy={(id: number) => {
                          onCopyData(id);
                        }}
                        onEdit={(id: number) => {
                          onEditData(id);
                        }}
                        onViewDetail={(id: number) => {
                          onViewDetail(id);
                        }}
                        onViewSubmissionsHistory={(id: number) => {
                          onViewSubmissionsHistory(id);
                        }}
                      />
                    </TableCellStyled>
                  </TableRow>
                ))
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
      <DeleteCoursePopup
        showPopUpStatus={showPopUpStatus}
        setShowPopUpStatus={setShowPopUpStatus}
        course={courseData}
        onAccept={onAcceptDelete}
      />
    </div>
  );
};

export default MyCoursesTable;
