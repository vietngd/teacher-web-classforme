import { useGetTeacherProfile } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetTeacherProfile";
import EditTeacherProfile from "./EditProfile";
import ViewTeacherProfile from "./ViewProfile";
import { useEffect, useState } from "react";
import {
  TEACHER_SESSION_DURATIONS,
  TEACHING_TYPE_CONSTANT,
  WEEKDAYS_CONSTANT,
} from "@mfc/helpers/constants/constants";
import { useGetGeneralInfo } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetGeneralInfo";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { formatTime } from "@mfc/helpers/utils/calendar";
import { useTranslations } from "next-intl";

export const convertDailyFreeTime = (data: any, t: any) => {
  let obj: any = {};
  (WEEKDAYS_CONSTANT || [])
    .map((v) => ({ ...v, label: t(v.label) }))
    .map((ele) => {
      obj[ele.code] = [];
    });
  if (
    data.freeSchedule?.dailyFreeTimes &&
    data.freeSchedule?.dailyFreeTimes?.length
  ) {
    data.freeSchedule.dailyFreeTimes.map((it: any) => {
      obj[it.dayOfWeek] = [];
      it.freeTimes &&
        it.freeTimes.map((itF: any) => {
          let arrStart = itF.startTime?.trim()?.split(":") || [];
          let arrEnd = itF.endTime?.trim()?.split(":") || [];
          if (arrStart?.length > 1 && arrEnd?.length > 1) {
            obj[it.dayOfWeek] = [
              ...obj[it.dayOfWeek],
              {
                startTime: {
                  hour: arrStart[0],
                  minute: arrStart[1],
                  valueTimeString: formatTime(arrStart[0], arrStart[1]),
                },
                endTime: {
                  hour: arrEnd[0],
                  minute: arrEnd[1],
                  valueTimeString: formatTime(arrEnd[0], arrEnd[1]),
                },
              },
            ];
          }
        });
    });
  }
  return obj;
};

export const convertDetailProfile = (data: any) => {
  let obj = {
    ...data,
    //Thông tin gia sư
    teachingTypeOnl:
      data.tutorInfo?.teachingType === TEACHING_TYPE_CONSTANT.ONLINE.value ||
      data.tutorInfo?.teachingType === TEACHING_TYPE_CONSTANT.BOTH.value
        ? TEACHING_TYPE_CONSTANT.ONLINE.value
        : null,
    teachingTypeOff:
      data.tutorInfo?.teachingType === TEACHING_TYPE_CONSTANT.OFFLINE.value ||
      data.tutorInfo?.teachingType === TEACHING_TYPE_CONSTANT.BOTH.value
        ? TEACHING_TYPE_CONSTANT.OFFLINE.value
        : null,
    sessionDurations: data.tutorInfo?.sessionDurations || [],
    provinceCode: data.tutorInfo?.provinceCode,
    districtCode: data.tutorInfo?.districtCode,
    wardCode: data.tutorInfo?.wardCode,
    incomePerLesson: data.tutorInfo?.incomePerLesson,
    feePerLesson: data.tutorInfo?.feePerLesson,
    actualIncomePerLesson: data.tutorInfo?.actualIncomePerLesson,
    [TEACHER_SESSION_DURATIONS.FIRST_DURATION.value]:
      (data.tutorInfo?.incomePerLesson || 0) * 0.5,
    [TEACHER_SESSION_DURATIONS.SECOND_DURATION.value]:
      data.tutorInfo?.incomePerLesson,
    [TEACHER_SESSION_DURATIONS.THIRD_DURATION.value]:
      (data.tutorInfo?.incomePerLesson || 0) * 2,
    [TEACHER_SESSION_DURATIONS.FOURTH_DURATION.value]:
      (data.tutorInfo?.incomePerLesson || 0) * 3,
    [TEACHER_SESSION_DURATIONS.FIFTH_DURATION.value]:
      (data.tutorInfo?.incomePerLesson || 0) * 1.5,
    //lịch trống
    timeZone: data.freeSchedule?.timezone,
    // startAt: data.freeSchedule?.startAt,
    // endAt: data.freeSchedule?.endAt,
    // startAt: data?.freeSchedule?.startAt ? new Date(data.freeSchedule.startAt) : undefined,
    // endAt: data?.freeSchedule?.endAt ? new Date(data.freeSchedule.endAt) : undefined,

    iterationTime:
      data.freeSchedule?.startAt && data.freeSchedule?.endAt ? "option" : null,
  };
  return obj;
};

const TeacherProfile = () => {
  const t = useTranslations();
  const [requestGetTeacherProfile] = useGetTeacherProfile();
  const [requestGetGeneralInfo] = useGetGeneralInfo();
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isCreate, setIsCreate] = useState<boolean>(false);
  const [listFile, setListFile] = useState<any[]>([]);
  const [listDegree, setListDegree] = useState<any[]>([]);

  const [detailProfile, setDetailProfile] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [listCategories, setListCategories] = useState<Array<any>>([]);
  const [listCurrentWorks, setListCurrentWorks] = useState<Array<any>>([]);
  const [listTeachingLevels, setListTeachingLevels] = useState<Array<any>>([]);
  const [listDegreeOptions, setListDegreeOptions] = useState<Array<any>>([]);
  const [listCertificateOptions, setListCertificateOptions] = useState<
    Array<any>
  >([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);
  const [listLanguage, setListLanguage] = useState<Array<any>>([]);
  const [listTimezone, setListTimezone] = useState<Array<any>>([]);
  const [dailyFreeTime, setDailyFreeTime] = useState<any>({});
  const [initialDailyFreeTime, setInitialDailyFreeTime] = useState<any>({});
  const [initialListFile, setInitialListFile] = useState<any>({});

  const getDetailTeacherProfileAsync = async () => {
    await requestGetTeacherProfile(
      setLoading,
      (data: any) => {
        const newObject = {
          ...convertDailyFreeTime(data, t),
        };
        setDetailProfile({
          ...convertDetailProfile(data),
        });
        setDailyFreeTime(newObject);
        setInitialDailyFreeTime(JSON.stringify(newObject));
        setListFile(data?.certificates || []);
        setListDegree(data?.degrees || []);
        setInitialListFile(JSON.stringify(data?.certificates));
        setIsCreate(false);
      },
      (error: any) => {
        setIsCreate(error?.data?.code === "error.teacher.profile.notFound");
        setDailyFreeTime({});
      }
    );
  };

  useEffect(() => {
    requestGetGeneralInfo(
      setLoading,
      (data: any) => {
        setListCategories(
          convertSelectData(data.categories || [], "id", "name")
        );
        setListCurrentWorks(
          convertSelectData(data.currentWorks || [], "value", "title")
        );
        setListTeachingLevels(
          convertSelectData(data.teachingLevels || [], "value", "title")
        );
        setListDegreeOptions(
          convertSelectData(data.degrees || [], "id", "name")
        );
        setListCertificateOptions(
          convertSelectData(data.certificates || [], "id", "name")
        );
        setListProvince(convertSelectData(data.provinces || [], "id", "name"));
        setListLanguage(
          convertSelectData(data.languages || [], "code", "name")
        );
        setListTimezone(
          convertSelectData(
            data.timezones?.map((el: any) => ({
              ...el,
              text: `${el.timezone} UTC ${
                el.rawOffset >= 0 ? `+${el.rawOffset}` : el.rawOffset
              }`,
            })) || [],
            "timezone",
            "timezone"
          )
        );
      },
      () => {}
    );
  }, []);
  useEffect(() => {
    getDetailTeacherProfileAsync().then((r) => {});
  }, []);

  const getComponent = () => {
    if (isEdit) {
      return (
        <EditTeacherProfile
          setIsEdit={setIsEdit}
          listCurrentWorks={listCurrentWorks}
          listTeachingLevels={listTeachingLevels}
          listCategories={listCategories}
          listProvince={listProvince}
          listLanguage={listLanguage}
          listTimezone={listTimezone}
          setListFile={setListFile}
          listFile={listFile}
          listDegree={listDegree}
          setListDegree={setListDegree}
          detailProfile={detailProfile}
          dailyFreeTime={dailyFreeTime}
          setDailyFreeTime={setDailyFreeTime}
          isCreate={isCreate}
          getDetailTeacherProfileAsync={getDetailTeacherProfileAsync}
          initialDailyFreeTime={initialDailyFreeTime}
          initialListFile={initialListFile}
          listDegreeOptions={listDegreeOptions}
          listCertificateOptions={listCertificateOptions}
        />
      );
    }
    return (
      <ViewTeacherProfile
        listCurrentWorks={listCurrentWorks}
        listTeachingLevels={listTeachingLevels}
        setIsEdit={setIsEdit}
        detailProfile={detailProfile}
        listCategories={listCategories}
        listProvince={listProvince}
        listLanguage={listLanguage}
        listTimezone={listTimezone}
        dailyFreeTime={dailyFreeTime}
        isCreate={isCreate}
        getDetailTeacherProfileAsync={getDetailTeacherProfileAsync}
      />
    );
  };
  return <div>{getComponent()}</div>;
};

export default TeacherProfile;
