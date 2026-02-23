import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import {
  COURSES_LEVEL,
  MY_TEACHER_COURSES_STATUS,
} from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import ConfirmSaveDraftPopup from "@mfc/nobi-components/teaching-profile/my-courses/components/common/ConfirmSaveDraftPopup";
import { useGetCourseDetail } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourseDetail";
import { useGetGeneralInfo } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourses";
import { useSubmitApproval } from "@mfc/nobi-hooks/teaching-profile/my-courses/useSubmitApproval";
import { useUpdateMyCourses } from "@mfc/nobi-hooks/teaching-profile/my-courses/useUpdateMyCourses";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import StatusCell from "../table/StatusCell";
import AddDescriptionComponent from "./add-new/AddDescriptionComponent";
import AddInfomationComponent from "./add-new/AddInfomationComponent";
import AddScheduleComponent from "./add-new/AddScheduleComponent";
import AddStudyProgramComponent from "./add-new/AddStudyProgramComponent";
import CancelEditCoursePopup from "./common/CancelEditCoursePopup";
import ConfirmUpdateCoursePopup from "./common/ConfirmUpdateCoursePopup";
import { FeedBack } from "./view-detail/feedBack";
import AddPricingsComponent from "./add-new/AddPricingsComponent";

const EditCourse = () => {
  const t = useTranslations();
  const router = useRouter();
  const { id } = router.query;
  const [initialData, setInitialData] = useState<any>(null);
  const dispatch = useAppDispatch();
  const [requestGeneralInfo] = useGetGeneralInfo();
  const [requestCourseDetail] = useGetCourseDetail();
  const [requestUpdateMyCourses] = useUpdateMyCourses();
  const [requestSubmitApproval] = useSubmitApproval();
  const [dataUser, setDataUser] = useState<any>({});
  const [validate, setValidate] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [listCategories, setListCategories] = useState<Array<any>>([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);
  const [dataDuration, setDataDuration] = useState<any>({});
  const [validateTime, setValidateTime] = useState<any>({});
  const [listLanguage, setListLanguage] = useState<Array<any>>([]);
  const [listLevel, setListLevel] = useState<Array<any>>([]);
  const [showPopUpConfirm, setShowPopUpConfirm] = useState<boolean>(false);
  const [showPopUpSaveDraft, setShowPopUpSaveDraft] = useState<boolean>(false);

  const [listScheduleSelect, setListScheduleSelect] = useState<any>([]);
  const [reviewerNote, setReviewerNote] = useState<string>("");
  const [courseStatus, setCourseStatus] = useState<string>("");
  const [validateLesson, setValidateLesson] = useState<any>({
    lesson: {},
  });
  const [validatePricing, setValidatePricing] = useState<any>({
    scheduleIndex: {},
    maxClassSize: {},
    totalPrice: {},
    totalLessons: {},
  });
  const [validateAge, setValidateAge] = useState<any>({});

  const [showPopupCancel, setShowPopupCancel] = useState<boolean>(false);
  const checkDeepCompare = (obj1: any, obj2: any) => {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
  };
  const disabledButtonDraft = () => {
    let disable = true;
    const isEdit =
      !(JSON.stringify(dataUser) === initialData) ||
      !checkDeepCompare(
        dataDuration?.durationPerLessonInMinute,
        JSON.parse(initialData)?.durationPerLessonInMinute
      );

    if (
      !isEmpty(dataUser.name?.trim()) ||
      dataUser.categoryIds ||
      dataUser.subCategories ||
      dataUser.subCategories?.length ||
      dataUser.languages ||
      dataUser.languages?.length ||
      dataUser.level ||
      dataUser.level?.length ||
      dataDuration.durationPerLessonInMinute >= 25 ||
      dataUser?.minAge ||
      dataUser?.maxAge ||
      dataUser.imageUrl ||
      dataUser.imageUrl?.length ||
      dataUser.previewVideoUrl ||
      dataUser.previewVideoUrl?.length ||
      dataUser.description ||
      dataUser.description?.length ||
      dataUser.objectives ||
      dataUser.objectives?.length
    ) {
      disable = false;
    }

    !isEmpty(dataUser.lessons) &&
      dataUser?.lessons.map((it: any) => {
        if (!isEmpty(it.name)) {
          disable = false;
        }
      });
    !isEmpty(dataUser.schedules) &&
      dataUser?.schedules.map((it: any) => {
        if (!isEmpty(it.startDate)) {
          disable = false;
        }
        it.scheduleDays.map((item: any) => {
          if (
            !isEmpty(item?.dayOfWeek) ||
            !isEmpty(item.startTime.valueTimeString) ||
            !isEmpty(item.endTime.valueTimeString)
          ) {
            disable = false;
          }
        });
      });
    !isEmpty(dataUser.pricings) &&
      dataUser?.pricings.map((it: any) => {
        if (
          (!isEmpty(it.maxClassSize) && it.maxClassSize != 0) ||
          (!isEmpty(it.minClassSize) && it.minClassSize != 0) ||
          !isEmpty(it.scheduleIndex) ||
          !isEmpty(it.totalLessons) ||
          !isEmpty(it.totalPrice)
        ) {
          disable = false;
        }
      });

    Object.values(validate).forEach((it: any) => {
      if (it.isError == true) {
        disable = true;
      }
    });
    if (dataUser?.minAge && dataUser?.maxAge) {
      Object.values(validateAge).forEach((it: any) => {
        if (it.isError === true) {
          disable = true;
        }
      });
    }
    if (!isEmpty(dataUser?.lessons)) {
      Object.values(validateLesson).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            disable = true;
          }
        });
      });
    }
    if (!isEmpty(dataUser?.schedules)) {
      Object.values(validateTime).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            disable = true;
          }
        });
      });
    }
    if (!isEmpty(dataUser?.pricings)) {
      Object.values(validatePricing).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            disable = true;
          }
        });
      });
    }
    if (disable) return true;
    if (!isEdit) return true;
    return false;
  };

  const disabledButtonSubmit = () => {
    let allRequestOK = false;

    if (
      isEmpty(dataUser.name?.trim()) ||
      isEmpty(dataUser.categoryIds) ||
      isEmpty(dataUser.subCategories) ||
      isEmpty(dataUser.languages) ||
      isEmpty(dataDuration.durationPerLessonInMinute) ||
      isEmpty(dataUser.lessons) ||
      (!isEmpty(dataUser.lessons) && isEmpty(dataUser.lessons[0]?.name))
    ) {
      return true;
    }

    Object.values(validate).forEach((it: any) => {
      if (it.isError == true) {
        allRequestOK = true;
      }
    });
    if (dataUser?.minAge && dataUser?.maxAge) {
      Object.values(validateAge).forEach((it: any) => {
        if (it.isError === true) {
          allRequestOK = true;
        }
      });
    }
    if (!isEmpty(dataUser?.lessons)) {
      Object.values(validateLesson).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            allRequestOK = true;
          }
        });
      });
    }
    if (!isEmpty(dataUser?.schedules)) {
      Object.values(validateTime).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            allRequestOK = true;
          }
        });
      });
    }
    return allRequestOK;
  };

  const onGetGeneralInfo = async () => {
    await requestGeneralInfo(
      [],
      setLoading,
      (res: any) => {
        setListCategories(
          convertSelectData(res?.categories || [], "id", "name")
        );
        setListProvince(convertSelectData(res?.provinces || [], "id", "name"));
        setListLanguage(
          convertSelectData(res?.languages || [], "code", "name")
        );
        setListLevel(COURSES_LEVEL.map((v) => ({ ...v, label: t(v.label) })));
      },
      () => {}
    ).then((r) => {});
  };
  const convertDetailCourse = (data: any) => {
    return { ...data };
  };
  useEffect(() => {
    if (id) {
      requestCourseDetail(
        Number(id),
        setLoading,
        (data: any) => {
          setCourseStatus(data?.status);
          setReviewerNote(data?.lastReviewerNote);
          setDataDuration({
            durationPerLessonInMinute: data?.durationPerLessonInMinute || null,
          });
          const x = data?.schedules?.map((item: any, idx: number) => {
            return {
              value: item?.index.toString(),
              label: `${t("IDS_CLASS_SCHEDULE")} ${idx + 1}`,
              canSelect: !data?.pricings?.some(
                (it: any) => it.scheduleIndex == item?.index
              ),
            };
          });
          setListScheduleSelect(x);
          let newObject = {
            ...convertDetailCourse(data),
            categoryIds: data?.categories[0]?.id,
            subCategories:
              data?.subCategories?.map((item: any) => item?.id) || [],
            languages: data?.languages?.map((x: any) => x?.code),
            lessons: data?.lessons,
            pricings: data?.pricings.map((item: any) => {
              return {
                maxClassSize: item?.maxClassSize || null,
                minClassSize:
                  item?.maxClassSize == 1 ? null : item.minClassSize || null,
                scheduleIndex: item?.scheduleIndex || null,
                totalLessons: item?.totalLessons || null,
                totalPrice: item?.totalPrice || 1000000,
              };
            }),
            durationPerLessonInMinute: data?.durationPerLessonInMinute || null,
            schedules: data?.schedules?.map((item: any, index: number) => {
              const pricing = data.pricings?.find(
                (p: any) => p.scheduleIndex === item.index
              );
              return {
                ...item,
                startDate:
                  item?.startDate && new Date(item?.startDate).toISOString(),

                scheduleDays: item?.scheduleDays?.map((it: any) => {
                  return {
                    dayOfWeek: it?.dayOfWeek,
                    startTime: {
                      hour: Number(it?.startTime?.split(":")[0]),
                      minute: Number(it?.startTime?.split(":")[1]),
                      valueTimeString: it?.startTime?.slice(0, -3),
                    },
                    endTime: {
                      hour: Number(it?.endTime?.split(":")[0]),
                      minute: Number(it?.endTime?.split(":")[1]),
                      valueTimeString: it?.endTime?.slice(0, -3),
                      nextDay: false,
                    },
                  };
                }),
                totalLessons: pricing?.totalLessons || null,
                minClassSize: pricing?.minClassSize || null,
                maxClassSize: pricing?.maxClassSize || null,
              };
            }),
          };
          setDataUser(newObject);
          setInitialData(JSON.stringify(newObject));
        },
        () => {}
      );
    }
  }, [id]);
  const convertListSchedule = (listSchedule: any) => {
    let tempList: Array<any> = [];
    if (!isEmpty(listSchedule)) {
      listSchedule.map((it: any, index: number) => {
        let arr: Array<any> = [];
        it.scheduleDays.map((item: any) => {
          arr = [
            ...arr,
            {
              startTime: item.startTime.valueTimeString,
              endTime: item.endTime.valueTimeString,
              dayOfWeek: item.dayOfWeek,
            },
          ];
        });
        tempList = [
          ...tempList,
          {
            ...it,
            scheduleDays: arr,
          },
        ];
      });
    }

    return tempList;
  };

  const convertListPricing = (listPricing: any) => {
    let tempList: Array<any> = [];

    if (!isEmpty(listPricing)) {
      let arr: Array<any> = [];
      listPricing.map((it: any) => {
        arr = [
          ...arr,
          {
            scheduleIndex: it.scheduleIndex ? Number(it.scheduleIndex) : null,
            totalPrice: it.totalPrice ? Number(it.totalPrice) : null,
            totalLessons: it.totalLessons ? Number(it.totalLessons) : null,
            minClassSize:
              !isEmpty(it.maxClassSize) && isEmpty(it.minClassSize)
                ? 1
                : it.minClassSize,
            maxClassSize: it.maxClassSize ? Number(it.maxClassSize) : null,
          },
        ];
      });
      tempList = arr;
    }
    return tempList;
  };

  function onUpdateCourse(isSaveDraft: boolean = false) {
    requestUpdateMyCourses(
      {
        name: dataUser.name ? dataUser.name : "",
        level: dataUser.level ? dataUser.level : "",
        description: dataUser.description ? dataUser.description : "",
        objectives: dataUser.objectives ? dataUser.objectives.toString() : "",
        imageUrl: dataUser.imageUrl ? dataUser.imageUrl : "",
        previewVideoUrl: dataUser.previewVideoUrl
          ? dataUser.previewVideoUrl
          : "",
        languages: dataUser.languages ? dataUser.languages : [],
        durationPerLessonInMinute: dataDuration.durationPerLessonInMinute
          ? dataDuration.durationPerLessonInMinute
          : null,
        minAge: dataUser.minAge ? dataUser.minAge : null,
        maxAge: dataUser.maxAge ? dataUser.maxAge : null,
        categoryIds:
          dataUser.subCategories && dataUser.categoryIds
            ? [...dataUser.subCategories, dataUser.categoryIds]
            : [],
        lessons: !isEmpty(dataUser.lessons) ? dataUser.lessons : [],
        schedules: !isEmpty(dataUser.schedules)
          ? convertListSchedule([...dataUser.schedules])
          : [],
        pricings: !isEmpty(dataUser.schedules)
          ? dataUser.schedules.map((schedule: any, index: number) => ({
              maxClassSize: schedule.maxClassSize || null,
              minClassSize: schedule.minClassSize || null,
              scheduleIndex: schedule.index,
              totalLessons: schedule.totalLessons || null,
              totalPrice: schedule.totalPrice || 1000000,
            }))
          : [],
        id: Number(id),
      },
      (res: any) => {
        if (isSaveDraft) {
          dispatch(
            setToast({
              message: t("IDS_SAVE_DRAFT_SUCCESS"),
              type: "success",
              show: true,
            })
          );
          router.replace(
            `/account/teaching-profile/my-courses/view-detail/${id}`
          );
          return;
        }
        requestSubmitApproval(
          Number(id),
          setLoading,
          (res: any) => {
            dispatch(
              setToast({
                message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
                type: "success",
                show: true,
              })
            );
            router.replace(
              `/account/teaching-profile/my-courses/view-detail/${id}`
            );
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
        );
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
    );
  }

  const onSaveDraft = () => {
    if (courseStatus == MY_TEACHER_COURSES_STATUS.WAITING_APPROVAL) {
      setShowPopUpSaveDraft(true);
      return;
    }
    onUpdateCourse(true);
  };

  const onSubmitApproval = (isSaveDraft: boolean = false) => {
    if (!isSaveDraft && dataUser?.lessons.length == 0) {
      dispatch(
        setToast({
          message: t("IDS_ADD_COURSE_PROGRAM"),
          type: "error",
          show: true,
        })
      );
      return;
    }
    if (courseStatus == MY_TEACHER_COURSES_STATUS.WAITING_APPROVAL) {
      setShowPopUpConfirm(true);
      return;
    }
    onUpdateCourse();
  };

  useEffect(() => {
    onGetGeneralInfo();
  }, []);

  return (
    <div className="w-full h-full">
      {showPopupCancel && (
        <CancelEditCoursePopup
          setShowPopUpStatus={setShowPopupCancel}
          showPopUpStatus={showPopupCancel}
          onAccept={() => {
            router.push(
              `/account/teaching-profile/my-courses/view-detail/${id}`
            );
          }}
          course={dataUser}
        />
      )}
      {!loading && (
        <div className="w-full rounded-lg bg-white flex flex-col p-3 md:p-6">
          <div
            className={
              "flex flex-row justify-between items-center border-b border-gray-1D pb-2 md:pb-4"
            }
          >
            <div
              className={
                "flex flex-col md:flex-row items-start md:items-center flex-1 md:gap-4"
              }
            >
              <div className="flex flex-row items-center">
                <Image
                  width={24}
                  height={24}
                  src={CaretLeft.src}
                  alt=""
                  className={`cursor-pointer md:w-[24px] md:h-[24px] w-[20px] h-[20px]`}
                  onClick={() => {
                    router.back();
                  }}
                />
                <p className="text-16-24 md:text-24-32 text-primary font-inter-700 ml-2">
                  {t("IDS_EDIT_COURSE")}
                </p>
                <div className="ml-1 md:ml-4">
                  <StatusCell status={courseStatus} />
                </div>
              </div>
            </div>
          </div>
          {reviewerNote ? (
            <div className={"mt-5 p-4 border border-[#F43434] rounded-lg"}>
              <FeedBack title={t("IDS_FEEDBACK_FROM_CLASS_FOR_ME")}>
                <span className={"text-14-20 font-inter-400"}>
                  {reviewerNote}
                </span>
              </FeedBack>
            </div>
          ) : null}

          {/* Thông tin chung */}
          <AddInfomationComponent
            dataDuration={dataDuration}
            setDataDuration={setDataDuration}
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
            listCategories={listCategories}
            listLanguage={listLanguage}
            listLevel={listLevel}
            validateAge={validateAge}
            setValidateAge={setValidateAge}
          />

          {/* Mô tả */}
          <AddDescriptionComponent
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
          />

          {/* Chương trình học */}
          <AddStudyProgramComponent
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validateLesson}
            setValidate={setValidateLesson}
            isCopy
          />

          {/* Lịch học dự kiến */}
          <AddScheduleComponent
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
            listSchedule={listScheduleSelect}
            setListSchedule={setListScheduleSelect}
            dataDuration={dataDuration}
            validateTime={validateTime}
            setValidateTime={setValidateTime}
            isEdit={true}
            validatePricing={validatePricing}
            setValidatePricing={setValidatePricing}
          />

          {/* Học phí */}
          {/* <AddPricingsComponent
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
            listSchedule={listScheduleSelect}
            setListSchedule={setListScheduleSelect}
            setValidatePricing={setValidatePricing}
            validatePricing={validatePricing}
            isEdit={true}
          /> */}

          <div
            className={
              "flex flex-col md:flex-row gap-2 md:gap-4 justify-center"
            }
          >
            <div className="flex gap-2 md:gap-4">
              <ButtonCommon
                title={t("IDS_CANCEL")}
                size={"s"}
                disabled={false}
                variant="text"
                bgOnHover={"#059341"}
                buttonType={"primary-border"}
                onClick={() => {
                  if (disabledButtonDraft()) {
                    router.push(
                      `/account/teaching-profile/my-courses/view-detail/${id}`
                    );
                    return;
                  }
                  setShowPopupCancel(true);
                }}
              />
              <ButtonCommon
                title={t("IDS_SAVE_DRAFT")}
                size={"s"}
                disabled={disabledButtonDraft() || loading}
                variant="text"
                bgOnHover={
                  disabledButtonDraft() || loading ? "#B0B0B0" : "#059341"
                }
                buttonType={
                  disabledButtonDraft() || loading ? "gray" : "primary"
                }
                onClick={() => {
                  onSaveDraft();
                }}
              />
            </div>
            <ButtonCommon
              title={t("IDS_REQUEST_APPROVAL")}
              size={"s"}
              disabled={disabledButtonSubmit() || loading}
              bgOnHover={
                disabledButtonSubmit() || loading ? "#B0B0B0" : "#FD7D9E"
              }
              buttonType={
                disabledButtonSubmit() || loading ? "gray" : "secondary"
              }
              onClick={() => {
                onSubmitApproval();
              }}
            />
          </div>
        </div>
      )}
      <ConfirmUpdateCoursePopup
        showPopUpStatus={showPopUpConfirm}
        setShowPopUpStatus={setShowPopUpConfirm}
        titleCourse={dataUser?.name}
        onAccept={onUpdateCourse}
      />
      <ConfirmSaveDraftPopup
        showPopUpStatus={showPopUpSaveDraft}
        setShowPopUpStatus={setShowPopUpSaveDraft}
        titleCourse={dataUser?.name}
        onAccept={() => onUpdateCourse(true)}
      />
    </div>
  );
};
export default EditCourse;
