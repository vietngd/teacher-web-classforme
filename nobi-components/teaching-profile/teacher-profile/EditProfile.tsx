import { useEffect, useMemo, useState } from "react";
import EditInfomationComponent from "./components/edit/EditInfomationComponent";
import EditTeacherComponent from "./components/edit/EditTeacherComponent";
import EditExperiencedComponent from "./components/edit/EditExperiencedComponent";
import EditInfoTutorComponent from "./components/edit/EditInfoTutorComponent";
import EditEmptyCalendarComponent from "./components/edit/EditEmptyCalendarComponent";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import Image from "next/image";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { useCreateTeacherProfile } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useCreateTeacherProfile";
import {
  SUBMISSION_STATUS,
  TEACHING_TYPE_CONSTANT,
  WEEKDAYS_CONSTANT,
} from "@mfc/helpers/constants/constants";
import { formatTime } from "@mfc/helpers/utils/calendar";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { useRegisterForApproval } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useRegisterForApproval";
import { useUpdateTeacherProfile } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useUpdateTeacherProfile";
import CancelPopup from "./components/CancelPopup";
import StatusCell from "@mfc/nobi-components/teaching-profile/my-courses/table/StatusCell";
import { StatusSubmission } from "@mfc/nobi-components/teaching-profile/my-courses/components/submissions/StatusSubmission";
import { Message } from "@mfc/nobi-components/common/Message";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

interface Props {
  setIsEdit: Function;
  listCategories: Array<any>;
  listProvince: Array<any>;
  listLanguage: Array<any>;
  listTimezone: Array<any>;
  listFile: Array<any>;
  setListFile: any;
  detailProfile: any;
  dailyFreeTime: any;
  setDailyFreeTime: Function;
  isCreate: boolean;
  getDetailTeacherProfileAsync: Function;
  initialDailyFreeTime?: any;
  initialListFile?: any;
  listCurrentWorks: Array<any>;
  listTeachingLevels: Array<any>;
  listDegree: Array<any>;
  setListDegree: Function;
  listDegreeOptions: Array<any>;
  listCertificateOptions: Array<any>;
}

const EditTeacherProfile = (props: Props) => {
  const {
    setIsEdit,
    listCategories,
    listProvince,
    listLanguage,
    listTimezone,
    listFile,
    setListFile,
    detailProfile,
    dailyFreeTime,
    setDailyFreeTime,
    isCreate,
    getDetailTeacherProfileAsync,
    initialDailyFreeTime,
    initialListFile,
    listCurrentWorks,
    listTeachingLevels,
    listDegree,
    setListDegree,
    listDegreeOptions,
    listCertificateOptions,
  } = props;
  const { profile } = useAppSelector((state) => state.common);

  const [dataUser, setDataUser] = useState<any>({});
  const [validate, setValidate] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [initialData, setInitialData] = useState<any>(null);
  const [validateDailyFreeTime, setValidateDailyFreeTime] = useState<any>({});
  const [requestCreateTeacherProfile] = useCreateTeacherProfile();
  const [requestUpdateTeacherProfile] = useUpdateTeacherProfile();
  const [requestRegisterForApproval] = useRegisterForApproval();
  const [showPopUpCancel, setShowPopUpCancel] = useState<boolean>(false);
  const t = useTranslations();
  const dispatch = useAppDispatch();

  useEffect(() => {
    let newObject: any = {
      ...detailProfile,
      name: detailProfile?.name ? detailProfile?.name : profile?.name,
      avatar: detailProfile?.avatar
        ? detailProfile?.avatar
        : profile?.avatar
        ? profile?.avatar
        : "",
      categories: (detailProfile.categories || []).map((it: any) => it.id),
      subCategories: (detailProfile.subCategories || []).map(
        (it: any) => it.id
      ),
      degreeDescription: detailProfile?.degreeDescription?.id,
      certificateDescriptions: (
        detailProfile.certificateDescriptions || []
      ).map((it: any) => it.id),
      language: (detailProfile.languages || []).map((it: any) => it.code),
      startAt: detailProfile?.freeSchedule?.startAt
        ? new Date(detailProfile.freeSchedule.startAt)
        : undefined,
      endAt: detailProfile?.freeSchedule?.endAt
        ? new Date(detailProfile.freeSchedule.endAt)
        : undefined,
      // tutorDescription: detailProfile?.tutorInfo?.tutorDescription,
      isOtherCategory: !isEmpty(detailProfile?.otherCategories),
      otherCategories: detailProfile?.otherCategories || [],
    };
    if (!isEmpty(detailProfile.categories)) {
      detailProfile.categories.forEach((el: any, idx: number) => {
        const categoryItemInfo = (detailProfile?.categories || []).find(
          (v: any) => v.id === el.id
        );
        const subCategoriesItemSelected = (
          categoryItemInfo?.subCategories || []
        ).map((v: any) => v.id);
        newObject = {
          ...newObject,
          [`categories_${idx}`]: el.id,
          [`subCategories_${idx}`]: subCategoriesItemSelected,
        };
      });
    }
    setDataUser(newObject);
    setInitialData(JSON.stringify(newObject));
  }, [detailProfile]);

  const checkDisabledButtonSubmit = () => {
    const isEdit =
      !(JSON.stringify(dataUser) === initialData) ||
      !(JSON.stringify(dailyFreeTime) === initialDailyFreeTime) ||
      !(JSON.stringify(listFile) === initialListFile);
    let allRequestOK = false;

    if (
      !dataUser.name?.trim() ||
      !dataUser.description?.trim() ||
      !dataUser.experiences?.trim() ||
      !dataUser.birthDate ||
      // !dataUser.categories ||
      // !dataUser.categories?.length ||
      // !dataUser.subCategories ||
      // !dataUser.subCategories?.length ||
      !dataUser.language ||
      !dataUser.language?.length ||
      !dataUser.currentWork ||
      // !dataUser.teachingLevels ||
      !dataUser.degreeDescription ||
      !dataUser.avatar?.trim() ||
      !dataUser.headline?.trim()
    ) {
      return true;
    }
    // validate categories and subCategories
    const categoriesKeys = Object.keys(dataUser)?.filter(
      (key: string) =>
        key.includes("categories_") && dataUser[key] !== undefined
    );
    const subCategoriesKeys = Object.keys(dataUser)?.filter((key: string) =>
      key.includes("subCategories_")
    );
    let categoriesValue: any[] = [];
    let subCategoriesValue: any[] = [];
    let hasEmpty = false;
    if (!isEmpty(categoriesKeys)) {
      (categoriesKeys || []).forEach((key: string) => {
        if (!isEmpty(dataUser[key]))
          categoriesValue = [...categoriesValue, dataUser[key]];
        if (
          !isEmpty(dataUser[key]) &&
          isEmpty(dataUser[key.replace("categories_", "subCategories_")])
        )
          hasEmpty = true;
      });
    }
    if (!isEmpty(subCategoriesKeys)) {
      (subCategoriesKeys || []).forEach((key: string) => {
        if (!isEmpty(dataUser[key]))
          subCategoriesValue = [...subCategoriesValue, ...dataUser[key]];
      });
    }
    if ((isEmpty(categoriesValue) && isEmpty(subCategoriesValue)) || hasEmpty)
      return true;

    // validate tutors
    if (
      dataUser.isTutor &&
      !dataUser.teachingTypeOnl &&
      !dataUser.teachingTypeOff
    ) {
      return true;
    }
    // if (dataUser.isTutor && !dataUser.tutorDescription) {
    //   return true;
    // }
    if (
      dataUser.isTutor &&
      dataUser.teachingTypeOff &&
      (!dataUser.provinceCode || !dataUser.districtCode || !dataUser.wardCode)
    ) {
      return true;
    }
    if (
      dataUser.isTutor &&
      (!dataUser.incomePerLesson ||
        !dataUser.actualIncomePerLesson ||
        !dataUser.sessionDurations ||
        !dataUser.sessionDurations?.length)
    ) {
      return true;
    }
    Object.values(validate).forEach((it: any) => {
      if (it.isError === true) {
        allRequestOK = true;
      }
    });
    if (dataUser.isTutor) {
      const checkboxValid = Object.values(validateDailyFreeTime).some(
        (it) => !isEmpty(it)
      );
      if (!checkboxValid) {
        return true;
      }
      if (
        !dataUser?.iterationTime ||
        !dataUser?.startAt ||
        !dataUser?.endAt ||
        !dataUser?.timeZone
      ) {
        return true;
      }
    }
    Object.values(validateDailyFreeTime).forEach((it: any) => {
      Object.values(it).forEach((itF: any) => {
        if (itF.isError === true) {
          allRequestOK = true;
        }
      });
    });
    if (!isEdit) return true;
    return allRequestOK;
  };
  const convertDataCreate = (data: any, dataDaly: any) => {
    let daily: any = [];
    (WEEKDAYS_CONSTANT || [])
      .map((v) => ({ ...v, label: t(v.label) }))
      .map((it) => {
        if (dataDaly[it.code] && dataDaly[it.code].length) {
          let freeTimes: Array<any> = [];
          dataDaly[it.code].map((itD: any) => {
            if (
              itD.startTime.minute != null &&
              itD.endTime.hour != null &&
              itD.endTime.minute != null
            ) {
              freeTimes = [
                ...freeTimes,
                {
                  startTime: formatTime(
                    itD.startTime.hour,
                    itD.startTime.minute
                  ),
                  endTime: formatTime(itD.endTime.hour, itD.endTime.minute),
                },
              ];
            }
          });
          daily = [
            ...daily,
            {
              dayOfWeek: it.code,
              freeTimes: freeTimes,
            },
          ];
        }
      });
    const categoriesKeys = Object.keys(data)?.filter((key: string) =>
      key.includes("categories_")
    );
    const subCategoriesKeys = Object.keys(data)?.filter((key: string) =>
      key.includes("subCategories_")
    );
    let categoriesValue: any[] = [];
    let subCategoriesValue: any[] = [];
    if (!isEmpty(categoriesKeys)) {
      (categoriesKeys || []).forEach((key: string) => {
        if (!isEmpty(data[key]))
          categoriesValue = [...categoriesValue, data[key]];
      });
    }
    if (!isEmpty(subCategoriesKeys)) {
      (subCategoriesKeys || []).forEach((key: string) => {
        if (!isEmpty(data[key]))
          subCategoriesValue = [...subCategoriesValue, ...data[key]];
      });
    }
    console.log("data", data);
    return {
      name: data.name,
      avatar: data.avatar,
      headline: data.headline,
      description: data.description,
      experiences: data.experiences,
      videoIntro: data.videoIntro,
      videoThumbnailUrl: null,
      languages: data.language,
      categoryIds: [...categoriesValue, ...subCategoriesValue],
      // categoryIds: [...(data.categories || []), ...(data.subCategories || [])],
      certificates: [...listFile],
      isTutor: data.isTutor || false,
      tutorInfo: data.isTutor
        ? {
            teachingType: data.isTutor
              ? data.teachingTypeOff === TEACHING_TYPE_CONSTANT.OFFLINE.value &&
                data.teachingTypeOnl === TEACHING_TYPE_CONSTANT.ONLINE.value
                ? TEACHING_TYPE_CONSTANT.BOTH.value
                : data.teachingTypeOff || data.teachingTypeOnl
              : null,
            // tutorDescription: data.tutorDescription,
            provinceCode:
              data.isTutor &&
              data.teachingTypeOff === TEACHING_TYPE_CONSTANT.OFFLINE.value
                ? data.provinceCode || 0
                : 0,
            districtCode:
              data.isTutor &&
              data.teachingTypeOff === TEACHING_TYPE_CONSTANT.OFFLINE.value
                ? data.districtCode || 0
                : 0,
            wardCode:
              data.isTutor &&
              data.teachingTypeOff === TEACHING_TYPE_CONSTANT.OFFLINE.value
                ? data.wardCode || 0
                : 0,
            incomePerLesson: data.isTutor ? data.incomePerLesson || 0 : 0,
            feePerLesson: data.isTutor ? data.feePerLesson || 0 : 0,
            actualIncomePerLesson: data.isTutor
              ? data.actualIncomePerLesson || 0
              : 0,
            sessionDurations: data.isTutor ? data.sessionDurations || [] : [],
          }
        : null,
      freeSchedule: data?.isTutor
        ? {
            timezone: data.timeZone || null,
            startAt: data.startAt ? data.startAt.toISOString() : null,
            endAt: data.endAt ? data.endAt.toISOString() : null,
            dailyFreeTimes: daily,
          }
        : null,
      teachingLevels: data.teachingLevels,
      currentWork: data.currentWork,
      address: data.address,
      taxCode: data.taxCode,
      degrees: [...listDegree],
      degreeDescription: data.degreeDescription,
      certificateDescription: data.certificateDescription,
      phone: data.phone,
      email: data.email,
      birthDate: data.birthDate,
      achievement: data.achievement,
      workplace: data.workplace,
      certificateDescriptions: data.certificateDescriptions,
      major: data.major,
      school: data.school,
      otherCategories: data?.isOtherCategory ? data?.otherCategories : null,
    };
  };

  const onCreateProfile = (isApproval: boolean = false) => {
    requestCreateTeacherProfile(
      convertDataCreate(dataUser, dailyFreeTime),
      setLoading,
      (res: any) => {
        if (!isApproval) {
          dispatch(
            setToast({
              message: t("IDS_SAVE_DRAFT_SUCCESS"),
              type: "success",
              show: true,
            })
          );
          getDetailTeacherProfileAsync();
          setIsEdit(false);
          return;
        }
        requestRegisterForApproval(
          setLoading,
          (res: any) => {
            dispatch(
              setToast({
                message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
                type: "success",
                show: true,
              })
            );
            setIsEdit(false);
            getDetailTeacherProfileAsync();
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

  const onUpdateProfile = (isApproval: boolean = false) => {
    requestUpdateTeacherProfile(
      convertDataCreate(dataUser, dailyFreeTime),
      setLoading,
      (res: any) => {
        if (!isApproval) {
          dispatch(
            setToast({
              message: t("IDS_SAVE_DRAFT_SUCCESS"),
              type: "success",
              show: true,
            })
          );
          getDetailTeacherProfileAsync();
          setIsEdit(false);
          return;
        }
        requestRegisterForApproval(
          setLoading,
          (res: any) => {
            dispatch(
              setToast({
                message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
                type: "success",
                show: true,
              })
            );
            setIsEdit(false);
            getDetailTeacherProfileAsync();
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

  const onAcceptCancel = () => {
    setShowPopUpCancel(false);
    setIsEdit(false);
    getDetailTeacherProfileAsync();
  };
  const disabledButtonSubmit = checkDisabledButtonSubmit();

  return (
    <div className="w-full max-w-[1018px] h-full">
      <div className="w-full rounded-lg bg-white flex flex-col p-3 lg:p-6">
        <div
          className={
            "flex flex-row justify-between items-center border-b border-gray-1D pb-2 lg:pb-4"
          }
        >
          <div
            className={"flex flex-row items-start lg:items-center flex-1 gap-2"}
          >
            <Image
              width={24}
              height={24}
              src={CaretLeft.src}
              alt=""
              className={`cursor-pointer`}
              onClick={() => {
                getDetailTeacherProfileAsync();
                setIsEdit(false);
              }}
            />
            <div
              className={
                "flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-2"
              }
            >
              <p className="text-16-24 lg:text-24-32 text-primary font-inter-700">
                {t("IDS_EDIT_TEACHER_PROFILE")}
              </p>
              {detailProfile?.status && (
                <StatusSubmission status={detailProfile?.status} />
              )}
            </div>
          </div>
        </div>

        {(detailProfile?.status == SUBMISSION_STATUS.REJECTED ||
          detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS) && (
          <Message
            type={detailProfile?.status}
            text={
              detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS
                ? t("IDS_CFM_UNDER_APPROVAL_CANT_EDIT")
                : detailProfile?.lastReviewerNote
            }
            padding="mt-5"
          />
        )}

        {/* Thông tin chung */}
        <EditInfomationComponent
          setDataUser={setDataUser}
          dataUser={dataUser}
          validate={validate}
          setValidate={setValidate}
          listCategories={listCategories}
          listLanguage={listLanguage}
          listCurrentWorks={listCurrentWorks}
          listTeachingLevels={listTeachingLevels}
          detailProfile={detailProfile}
          listFile={listFile}
          setListFile={setListFile}
          listDegree={listDegree}
          setListDegree={setListDegree}
          listDegreeOptions={listDegreeOptions}
          listCertificateOptions={listCertificateOptions}
        />

        {/* Về giáo viên */}
        <EditTeacherComponent
          setDataUser={setDataUser}
          dataUser={dataUser}
          validate={validate}
          setValidate={setValidate}
          listFile={listFile}
          setListFile={setListFile}
          listCategories={listCategories}
          listLanguage={listLanguage}
          listCurrentWorks={listCurrentWorks}
          listTeachingLevels={listTeachingLevels}
          detailProfile={detailProfile}
        />

        {/* Kinh nghiệm */}
        {/* <EditExperiencedComponent
          listFile={listFile}
          setListFile={setListFile}
          // uploadedFiles={uploadedFiles}
          // setUploadedFiles={setUploadedFiles}
          setDataUser={setDataUser}
          dataUser={dataUser}
          validate={validate}
          setValidate={setValidate}
        /> */}

        {/* Thông tin gia sư */}
        <EditInfoTutorComponent
          setDataUser={setDataUser}
          dataUser={dataUser}
          validate={validate}
          setValidate={setValidate}
          listProvince={listProvince}
          detailProfile={detailProfile}
        />
        {/* Lịch trống */}
        {dataUser["isTutor"] && (
          <EditEmptyCalendarComponent
            listTimezone={listTimezone}
            dailyFreeTime={dailyFreeTime}
            setDailyFreeTime={setDailyFreeTime}
            hiddenBorderBottom
            setDataUser={setDataUser}
            dataUser={dataUser}
            validate={validate}
            setValidate={setValidate}
            validateDailyFreeTime={validateDailyFreeTime}
            setValidateDailyFreeTime={setValidateDailyFreeTime}
          />
        )}

        <div
          className={
            "flex flex-col md:flex-row gap-2 md:gap-4 justify-center pt-1 lg:pt-5"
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
                if (disabledButtonSubmit) {
                  getDetailTeacherProfileAsync();
                  setIsEdit(false);
                  return;
                }
                setShowPopUpCancel(true);
              }}
            />
            <ButtonCommon
              title={t("IDS_SAVE_DRAFT")}
              size={"s"}
              disabled={disabledButtonSubmit || loading}
              // disabled={isValidData()}
              variant="text"
              bgOnHover={
                disabledButtonSubmit || loading ? "#B0B0B0" : "#059341"
              }
              buttonType={disabledButtonSubmit || loading ? "gray" : "primary"}
              onClick={() => {
                if (isCreate) {
                  onCreateProfile();
                } else {
                  onUpdateProfile();
                }
              }}
            />
          </div>
          <ButtonCommon
            title={t("IDS_SENT_REQUEST_APPROVAL")}
            size={"s"}
            disabled={disabledButtonSubmit || loading}
            bgOnHover={disabledButtonSubmit || loading ? "#B0B0B0" : "#FD7D9E"}
            buttonType={disabledButtonSubmit || loading ? "gray" : "secondary"}
            onClick={() => {
              if (isCreate) {
                onCreateProfile(true);
              } else {
                onUpdateProfile(true);
              }
            }}
          />
        </div>
      </div>
      <CancelPopup
        showPopUpCancel={showPopUpCancel}
        setShowPopUpCancel={setShowPopUpCancel}
        message={t("IDS_CONFIRM_CANCEL_TEACHER_PROFILE_CHANGES")}
        onAccept={onAcceptCancel}
      />
    </div>
  );
};

export default EditTeacherProfile;
