import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { COURSES_LEVEL } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useCreateMyCourses } from "@mfc/nobi-hooks/teaching-profile/my-courses/useCreateMyCourses";
import { useGetGeneralInfo } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetCourses";
import { useSubmitApproval } from "@mfc/nobi-hooks/teaching-profile/my-courses/useSubmitApproval";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import AddDescriptionComponent from "./add-new/AddDescriptionComponent";
import AddInfomationComponent from "./add-new/AddInfomationComponent";
import AddPricingsComponent from "./add-new/AddPricingsComponent";
import AddScheduleComponent from "./add-new/AddScheduleComponent";
import AddStudyProgramComponent from "./add-new/AddStudyProgramComponent";
import CancelEditCoursePopup from "./common/CancelEditCoursePopup";
import { useTranslations } from "next-intl";

const AddNewCourse = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const t = useTranslations();

  const [requestGeneralInfo] = useGetGeneralInfo();
  const [requestCreateMyCourses] = useCreateMyCourses();
  const [requestSubmitApproval] = useSubmitApproval();

  const [dataUser, setDataUser] = useState<any>({});
  const [dataDuration, setDataDuration] = useState<any>({});
  const [validate, setValidate] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [listCategories, setListCategories] = useState<Array<any>>([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);
  const [listLanguage, setListLanguage] = useState<Array<any>>([]);
  const [listLevel, setListLevel] = useState<Array<any>>([]);
  const [showPopUpStatus, setShowPopUpStatus] = useState(false);
  const [listScheduleSelect, setListScheduleSelect] = useState<any>([]);
  const [validateTime, setValidateTime] = useState<any>({});
  const [showPopupCancel, setShowPopupCancel] = useState<boolean>(false);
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

  const onCreateMyCourse = (isSaveDraft: boolean = false) => {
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
    requestCreateMyCourses(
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
          : 0,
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
      },
      setLoading,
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
            `/account/teaching-profile/my-courses/view-detail/${res?.data?.id}`
          );
          return;
        }
        requestSubmitApproval(
          res?.data?.id,
          setLoading,
          (response: any) => {
            dispatch(
              setToast({
                message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
                type: "success",
                show: true,
              })
            );
            router.replace(
              `/account/teaching-profile/my-courses/view-detail/${res?.data?.id}`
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
  };

  const disabledButtonDraft = () => {
    let disable = true;
    // Enable khi nhập ít nhất 1 field và k có lỗi validate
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
      dataUser.minAge ||
      dataUser.minAge?.length ||
      dataUser.maxAge ||
      dataUser.maxAge?.length ||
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
            !isEmpty(item.dayOfWeek) ||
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

    return disable;
  };

  const disabledButtonSubmit = () => {
    let allRequestOK = false;
    // Enable khi nhập tất cả field required
    if (
      isEmpty(dataUser.name?.trim()) ||
      isEmpty(dataUser.categoryIds) ||
      isEmpty(dataUser.subCategories) ||
      isEmpty(dataUser.languages) ||
      isEmpty(dataDuration.durationPerLessonInMinute) ||
      isEmpty(dataUser.lessons[0]?.name)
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
      dataUser?.schedules?.forEach((schedule: any) => {
        if (
          isEmpty(schedule?.startDate) ||
          schedule?.scheduleDays?.some(
            (day: any) =>
              isEmpty(day.dayOfWeek) ||
              isEmpty(day.startTime.hour) ||
              isEmpty(day.startTime.minute) ||
              isEmpty(day.endTime.hour) ||
              isEmpty(day.endTime.minute)
          )
        ) {
          allRequestOK = true;
        }
      });
      Object.values(validateTime).forEach((it: any) => {
        Object.values(it).forEach((itF: any) => {
          if (itF.isError === true) {
            allRequestOK = true;
          }
        });
      });
    }
    // if (!isEmpty(dataUser?.pricings)) {
    //   dataUser?.pricings?.forEach((pricing: any) => {
    //     if (
    //       isEmpty(pricing?.scheduleIndex) ||
    //       isEmpty(pricing?.totalPrice) ||
    //       isEmpty(pricing?.totalLessons) ||
    //       isEmpty(pricing?.maxClassSize)
    //     ) {
    //       allRequestOK = true;
    //     }
    //   });
    //   Object.values(validatePricing).forEach((it: any) => {
    //     Object.values(it).forEach((itF: any) => {
    //       if (itF.isError === true) {
    //         allRequestOK = true;
    //       }
    //     });
    //   });
    // }

    return allRequestOK;
  };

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

        // Tìm totalLessons và minClassSize tương ứng từ pricing
        const pricing = dataUser.pricings?.find(
          (p: any) => p.scheduleIndex === index + 1
        );

        tempList = [
          ...tempList,
          {
            ...it,
            scheduleDays: arr,
            totalLessons: pricing?.totalLessons || null,
            minClassSize: pricing?.minClassSize || null,
            maxClassSize: pricing?.maxClassSize || null,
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
            router.back();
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
                <p className="text-16-24 md:text-24-32 text-primary font-inter-700">
                  {t("IDS_CREATE_NEW_COURSE")}
                </p>
              </div>
            </div>
          </div>

          {/* Thông tin chung */}
          <AddInfomationComponent
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
            listCategories={listCategories}
            listLanguage={listLanguage}
            listLevel={listLevel}
            setDataDuration={setDataDuration}
            dataDuration={dataDuration}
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
            validatePricing={validatePricing}
            setValidatePricing={setValidatePricing}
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
                    router.back();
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
                  onCreateMyCourse(true);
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
                onCreateMyCourse();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AddNewCourse;
