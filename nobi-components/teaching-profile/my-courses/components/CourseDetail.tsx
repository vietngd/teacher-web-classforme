import React, { useEffect, useState } from "react";
import { useGetCourseDetail } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourseDetail";
import { useRouter } from "next/router";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import Image from "next/image";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import IcEdit from "@mfc/assests/icons/ic_pencil_simple.svg";
import IcTrash from "@mfc/assests/icons/ic_trash_red.svg";
import IcOpenEye from "@mfc/assests/icons/ic_open_eye.svg";

import { MY_TEACHER_COURSES_STATUS } from "@mfc/helpers/constants/constants";
import { FeedBack } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/feedBack";
import { ViewInformation } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/ViewInfomation";
import { DescriptionComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/Description";
import { StudyProgramComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/StudyProgram";
import StatusCell from "@mfc/nobi-components/teaching-profile/my-courses/table/StatusCell";
import { useDeleteTeacherCourse } from "@mfc/nobi-hooks/teaching-profile/my-courses/useDeleteTeacherCourse";
import DeleteCoursePopup from "@mfc/nobi-components/teaching-profile/my-courses/components/common/DeleteCoursePopup";
import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useSubmitApproval } from "@mfc/nobi-hooks/teaching-profile/my-courses/useSubmitApproval";
import { PricingsComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/Pricings";
import { ScheduleComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/Schedule";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

export const CourseDetail = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const t = useTranslations();
  const { id } = router.query;
  const [requestCourseDetail] = useGetCourseDetail();
  const [requestDeleteTeacherCourse] = useDeleteTeacherCourse();
  const [requestSubmitApproval] = useSubmitApproval();

  const [detailCourse, setDetailCourse] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [showPopUpStatus, setShowPopUpStatus] = useState<boolean>(false);
  const [reviewerNote, setReviewerNote] = useState<string>("");

  const convertDetailCourse = (data: any) => {
    return {
      ...data,
      categoryIds: data?.categories[0]?.id,
      pricings: data?.pricings.map((item: any) => {
        return {
          maxClassSize: item?.maxClassSize || null,
          minClassSize:
            item?.maxClassSize == 1 ? null : item.minClassSize || null,
          scheduleIndex: item?.scheduleIndex || null,
          totalLessons: item?.totalLessons || null,
          totalPrice: item.totalPrice || 1000000,
        };
      }),
      schedules: data?.schedules.map((item: any) => {
        const pricing = data?.pricings?.find(
          (p: any) => p.scheduleIndex === item?.index
        );
        return {
          ...item,
          scheduleIndex: item?.scheduleIndex || null,
          totalLessons: pricing?.totalLessons || null,
          minClassSize: pricing?.minClassSize || null,
          maxClassSize: pricing?.maxClassSize || null,
        };
      }),
    };
  };

  const getCourseDetail = async () => {
    requestCourseDetail(
      Number(id),
      setLoading,
      (data: any) => {
        setReviewerNote(data?.lastReviewerNote);
        setDetailCourse({
          ...convertDetailCourse(data),
        });
      },
      () => {}
    ).then((r) => {});
  };

  useEffect(() => {
    getCourseDetail().then((r) => {});
  }, []);

  const onAcceptDelete = () => {
    if (detailCourse?.id) {
      requestDeleteTeacherCourse(
        detailCourse.id,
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
          router.back();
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

  const disabledButtonSubmit = () => {
    return (
      isEmpty(detailCourse.name?.trim()) ||
      isEmpty(detailCourse.categoryIds) ||
      isEmpty(detailCourse.subCategories) ||
      isEmpty(detailCourse.languages) ||
      isEmpty(detailCourse.durationPerLessonInMinute) ||
      isEmpty(detailCourse.lessons) ||
      (!isEmpty(detailCourse.lessons) && isEmpty(detailCourse.lessons[0].name))
    );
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
        getCourseDetail().then((r) => {});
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

  const onViewSubmissionsHistory = () => {
    router.push(
      `/account/teaching-profile/my-courses/submissions-history/${id}`
    );
  };

  const getComponent = () => {
    return (
      <div className="w-full h-full">
        {!loading ? (
          <div className="w-full rounded-lg bg-white flex flex-col p-3 lg:p-6">
            {/*Header and action*/}
            <div
              className={
                "flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center border-b border-gray-1D pb-2 lg:pb-4"
              }
            >
              <div
                className={
                  "flex flex-row items-start lg:items-center flex-1 lg:gap-2"
                }
              >
                <Image
                  alt=""
                  src={CaretLeft}
                  width={24}
                  height={24}
                  className={"cursor-pointer w-6 h-6 lg:w-6 lg:h-6"}
                  onClick={() => {
                    router.back();
                  }}
                />
                <div
                  className={
                    "flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-2"
                  }
                >
                  <p className="text-16-24 lg:text-24-32 text-primary font-inter-700 text-center flex-1">
                    {detailCourse?.name}
                  </p>
                  <div>
                    <StatusCell status={detailCourse.status} />
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-row w-full lg:w-auto gap-1 flex-end justify-end"
                }
              >
                {detailCourse.status !== MY_TEACHER_COURSES_STATUS.PUBLISHED &&
                detailCourse.status !==
                  MY_TEACHER_COURSES_STATUS.APPROVAL_IN_PROCESS ? (
                  <div
                    className={
                      "w-[36px] h-[36px] md:w-[40px] md:h-[40px] border border-[#F5222D] rounded flex items-center justify-center flex-shrink-0"
                    }
                  >
                    <Image
                      alt=""
                      src={IcTrash}
                      width={24}
                      height={24}
                      className={"cursor-pointer w-6 h-6"}
                      onClick={() => {
                        setShowPopUpStatus(true);
                      }}
                    />
                  </div>
                ) : null}
                {detailCourse.status !== MY_TEACHER_COURSES_STATUS.PUBLISHED &&
                detailCourse.status !==
                  MY_TEACHER_COURSES_STATUS.APPROVAL_IN_PROCESS ? (
                  <div
                    className={
                      "w-[36px] h-[36px] md:w-[40px] md:h-[40px] rounded bg-button-primary flex items-center justify-center flex-shrink-0"
                    }
                  >
                    <Image
                      alt=""
                      src={IcEdit}
                      width={24}
                      height={24}
                      className={"cursor-pointer w-6 h-6"}
                      onClick={() => {
                        router
                          .push({
                            pathname: `/account/teaching-profile/my-courses/edit/${id}`,
                          })
                          .then((r) => {});
                      }}
                    />
                  </div>
                ) : null}
                {detailCourse.status == MY_TEACHER_COURSES_STATUS.DRAFT ? (
                  <ButtonCommon
                    title={t("IDS_SENT_REQUEST_APPROVAL")}
                    size={"s"}
                    disabled={disabledButtonSubmit() || loading}
                    bgOnHover={
                      disabledButtonSubmit() || loading ? "#B0B0B0" : "#FD7D9E"
                    }
                    buttonType={
                      disabledButtonSubmit() || loading ? "gray" : "secondary"
                    }
                    onClick={() => {
                      onSubmitApproval(detailCourse.id);
                    }}
                  />
                ) : null}
              </div>
            </div>

            {/*Xem lịch sử phê duyệt*/}
            <div
              onClick={() => onViewSubmissionsHistory()}
              className={
                "pt-5 flex flex-row items-center gap-1 cursor-pointer w-[172px]"
              }
            >
              <Image
                alt=""
                src={IcOpenEye}
                width={16}
                height={16}
                className={"cursor-pointer w-4 h-4 lg:w-4 lg:h-4"}
                onClick={() => {}}
              />
              <p className="text-14-20 lg:text-14-20 text-[#4D67FF] font-inter-500">
                {t("IDS_VIEW_APPROVAL_HISTORY")}
              </p>
            </div>

            {/*Phản hồi từ Class for me*/}
            {reviewerNote ? (
              <div className={"mt-5 p-4 border border-[#F43434] rounded-lg"}>
                <FeedBack title={t("IDS_FEEDBACK_FROM_CLASS_FOR_ME")}>
                  <span className={"text-14-20 font-inter-400"}>
                    {reviewerNote}
                  </span>
                </FeedBack>
              </div>
            ) : null}

            {detailCourse.status ==
            MY_TEACHER_COURSES_STATUS.APPROVAL_IN_PROCESS ? (
              <div
                className={
                  "mb-1 lg:mb-0 mt-5 p-4 border border-semantic-10 rounded-lg"
                }
              >
                <div className="text-14-20 lg:text-16-24 font-inter-500 text-semantic-10">
                  {t("IDS_CFM_UNDER_APPROVAL_CANT_EDIT")}
                </div>
              </div>
            ) : null}

            {/* Thông tin chung */}
            <ViewInformation detailCourse={detailCourse} />

            {/*Mô tả*/}
            <DescriptionComponent detailCourse={detailCourse} />

            {/*Chương trình học*/}
            <StudyProgramComponent detailCourse={detailCourse} />

            {/*Lịch học dự kiến*/}
            <ScheduleComponent detailCourse={detailCourse} />

            {/*Học phí*/}
            {/* <PricingsComponent detailCourse={detailCourse} /> */}
          </div>
        ) : null}
        <DeleteCoursePopup
          showPopUpStatus={showPopUpStatus}
          setShowPopUpStatus={setShowPopUpStatus}
          course={detailCourse}
          onAccept={onAcceptDelete}
        />
      </div>
    );
  };

  return <div>{getComponent()}</div>;
};
