import { formatTime } from "@mfc/helpers/utils/calendar";
import { getRandomInt, isEmpty } from "@mfc/helpers/utils/common";
import { convertArrayGroupBy } from "@mfc/helpers/utils/teachingProfile";
import { customDate, doListsOverlap } from "@mfc/helpers/utils/validate";
import { MyDatePicker } from "@mfc/nobi-components/common/input/MyDatePicker";
import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import CustomInputNumberRangeComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberRangeComponent";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { subDays } from "date-fns";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect } from "react";
import CollapseCompoment from "../common/CollapseCompoment";
import ScheduleDayComponent from "../common/ScheduleDayComponent";

interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listSchedule: any;
  setListSchedule: Function;
  dataDuration: any;
  setValidateTime: Function;
  validateTime: any;
  isEdit?: boolean;
  validatePricing: any;
  setValidatePricing: Function;
}

const AddScheduleComponent = (props: Props) => {
  const {
    dataDuration,
    dataUser,
    setDataUser,
    setValidate,
    validate,
    listSchedule,
    setListSchedule,
    validateTime,
    setValidateTime,
    isEdit = false,
    validatePricing,
    setValidatePricing,
  } = props;
  const router = useRouter();
  const { id } = router.query;
  const t = useTranslations();
  useEffect(() => {
    const listId = dataUser?.schedules?.map((it: any) => it?.index);
    if (isEdit) return;
    let idSchedule = getRandomInt(1, 1000000000, listId);
    setDataUser((prev: any) => {
      prev["schedules"] = [
        {
          index: idSchedule,
          startDate: null,
          scheduleDays: [
            {
              dayOfWeek: null,
              startTime: {
                hour: null,
                minute: null,
                valueTimeString: null,
                nextDay: false,
              },
              endTime: {
                hour: null,
                minute: null,
                valueTimeString: null,
                nextDay: false,
              },
            },
          ],
        },
      ];
      return { ...prev };
    });
    let arr: any = [];
    arr.push({
      label: `${t("IDS_CLASS_SCHEDULE")} 1`,
      value: idSchedule,
      canSelect: true,
    });
    setListSchedule(arr);
  }, []);

  {
    /* Add lịch học */
  }
  const onAddSchedule = (e: any) => {
    const listId = dataUser?.schedules?.map((it: any) => it?.index);
    let idSchedule = getRandomInt(1, 1000000000, listId);

    setDataUser((prev: any) => {
      prev["schedules"] = [
        ...prev["schedules"],
        {
          index: idSchedule,
          startDate: null,
          scheduleDays: [
            {
              dayOfWeek: null,
              startTime: {
                hour: null,
                minute: null,
                valueTimeString: null,
                nextDay: false,
              },
              endTime: {
                hour: null,
                minute: null,
                valueTimeString: null,
                nextDay: false,
              },
            },
          ],
        },
      ];
      return { ...prev };
    });
    // Add item trong lịch học dự kiến (5.Học phí)
    setListSchedule([
      ...listSchedule,
      {
        label: `${t("IDS_CLASS_SCHEDULE")} ${listSchedule.length + 1}`,
        value: idSchedule,
        canSelect: true,
      },
    ]);
  };

  const onChangeSchedule = (idx: number, value: any, attr: string) => {
    setDataUser((prev: any) => {
      prev["schedules"][idx][attr] = value;
      return { ...prev };
    });
  };

  const onDeleteSchedule = (idx: number, idxItem: number) => {
    setDataUser((prev: any) => {
      prev["schedules"] = prev["schedules"].filter((e: any, index: any) => {
        return index != idx;
      });
      return { ...prev };
    });
    setValidateTime({});
  };

  {
    /* Add buổi học */
  }
  const onAddScheduleDay = (idx: any) => {
    setDataUser((prev: any) => {
      prev["schedules"][idx]["scheduleDays"] = [
        ...prev["schedules"][idx]["scheduleDays"],
        {
          dayOfWeek: null,
          startTime: {
            hour: null,
            minute: null,
            valueTimeString: null,
            nextDay: false,
          },
          endTime: {
            hour: null,
            minute: null,
            valueTimeString: null,
            nextDay: false,
          },
        },
      ];
      return { ...prev };
    });
  };

  const onChangeScheduleDay = (
    itemIndex: any,
    idxSchedule: any,
    value: any,
    attr: string
  ) => {
    setDataUser((prev: any) => {
      prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr] = value;
      return { ...prev };
    });
  };

  const changeEndTimePicker = (val?: number, startTime?: number) => {
    if (startTime != null && val != null) {
      let time = startTime + val;
      let hour = Math.floor(time / 60);
      let minute = Math.round((time / 60 - Math.floor(time / 60)) * 60);
      if (hour >= 24) {
        return {
          hour: hour - 24,
          minute: minute,
          valueTimeString: formatTime(hour - 24, minute),
          nextDay: true,
        };
      }
      return {
        hour: hour,
        minute: minute,
        valueTimeString: formatTime(hour, minute),
        nextDay: false,
      };
    }
    return {
      hour: null,
      minute: null,
      valueTimeString: null,
      nextDay: false,
    };
  };

  const onChangeSizeClass = (
    idx: number,
    value1: number,
    value2: number,
    attr1: any,
    attr2: any
  ) => {
    setDataUser((prev: any) => {
      prev["schedules"][idx]["minClassSize"] = value2;
      prev["schedules"][idx]["maxClassSize"] = value1;
      return { ...prev };
    });
    onValidateScheduleIndex();
  };

  function onValidateScheduleIndex() {
    (dataUser?.pricings || []).map((item: any, idx: any) => {
      if (
        item.scheduleIndex == null &&
        (!isEmpty(item.totalPrice) ||
          !isEmpty(item.minClassSize) ||
          !isEmpty(item.maxClassSize) ||
          !isEmpty(item.totalLessons)) &&
        dataUser?.schedules.length == 0
      ) {
        validatePricing["scheduleIndex"][idx] = {
          isError: true,
          message: t("IDS_SELECT_LANGUAGE"),
          checkRules: true,
        };
      } else if (
        item.scheduleIndex == null &&
        (!isEmpty(item.totalPrice) ||
          !isEmpty(item.minClassSize) ||
          !isEmpty(item.maxClassSize) ||
          !isEmpty(item.totalLessons))
      ) {
        validatePricing["scheduleIndex"][idx] = {
          isError: true,
          message: t("IDS_SELECT_SCHEDULED_CLASSES"),
          checkRules: true,
        };
      } else {
        validatePricing["scheduleIndex"][idx] = {
          isError: false,
          message: "",
          checkRules: true,
        };
      }
      setValidatePricing({
        ...validatePricing,
      });
    });
  }

  const onChangeScheduleDayTimePicker = (
    itemIndex: any,
    idxSchedule: any,
    attr: string,
    hour?: any,
    minute?: any
  ) => {
    setDataUser((prev: any) => {
      let hourVal = null;
      let minuteVal = null;

      // if (hour != null && minute != null) {

      //   hourVal = hour;
      //   minuteVal = minuteVal;
      //   prev["schedules"][itemIndex]["scheduleDays"][idxSchedule] = {
      //     ...prev["schedules"][itemIndex]["scheduleDays"][idxSchedule],
      //     [attr]: {
      //       ...prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr],
      //       hour: hour,
      //       minute: minute,
      //     },
      //     "endTime": changeEndTimePicker(prev["durationPerLessonInMinute"], Number(hourVal || 0) * Number(minuteVal || 0))
      //   };
      //   return { ...prev };
      // }

      hourVal = hour
        ? Number(hour)
        : prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr]
            .hour || 0;
      minuteVal = minute
        ? Number(minute)
        : prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr]
            .minute || 0;

      prev["schedules"][itemIndex]["scheduleDays"][idxSchedule] = {
        ...prev["schedules"][itemIndex]["scheduleDays"][idxSchedule],
        [attr]: {
          ...prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr],
          hour: hour
            ? Number(hour)
            : prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr]
                .hour || 0,
          minute: minute
            ? Number(minute)
            : prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][attr]
                .minute || 0,
          valueTimeString: formatTime(
            hour
              ? Number(hour)
              : Number(
                  prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][
                    attr
                  ].hour
                ) || 0,
            minute
              ? Number(minute)
              : Number(
                  prev["schedules"][itemIndex]["scheduleDays"][idxSchedule][
                    attr
                  ].minute
                ) || 0
          ),
        },
        endTime: changeEndTimePicker(
          dataDuration["durationPerLessonInMinute"],
          Number(hourVal || 0) * 60 + Number(minuteVal || 0)
        ),
      };
      return { ...prev };
    });
  };

  useEffect(() => {
    if (dataUser?.schedules) {
      dataUser.schedules.map((itS: any, idS: number) => {
        (itS.scheduleDays || []).map((itSD: any, idSD: number) => {
          if (itSD.startTime?.hour != null) {
            dataUser["schedules"][idS]["scheduleDays"][idSD] = {
              ...dataUser["schedules"][idS]["scheduleDays"][idSD],
              endTime: changeEndTimePicker(
                dataDuration["durationPerLessonInMinute"],
                Number(itSD.startTime?.hour || 0) * 60 +
                  Number(itSD.startTime?.minute || 0)
              ),
            };
          }
        });
      });
      setDataUser({ ...dataUser });
    }
  }, [dataDuration]);
  useEffect(() => {
    (dataUser?.schedules || []).map((itS: any, idS: number) => {
      validateTime[idS] = {};
      let arrGroup: any =
        convertArrayGroupBy(itS.scheduleDays || [], "dayOfWeek") || [];
      if (arrGroup && arrGroup.length) {
        arrGroup.map((itGroup: any) => {
          if (itGroup && itGroup.length) {
            itGroup.map((itFree: any, idxFree: number) => {
              if (
                itFree["startTime"]?.hour != null &&
                itFree["startTime"]?.minute != null &&
                itFree["endTime"]?.hour != null &&
                itFree["endTime"]?.minute != null
              ) {
                let check = doListsOverlap(
                  customDate(
                    itFree["startTime"]?.hour,
                    itFree["startTime"]?.minute
                  ),
                  customDate(
                    itFree["endTime"]?.hour,
                    itFree["endTime"]?.minute
                  ),
                  itGroup,
                  idxFree
                );
                validateTime[idS][`${itFree.position}overlap`] = {
                  isError: check,
                  message: check ? t("IDS_NO_OVERLAPPING_CLASSES") : "",
                  checkRules: true,
                };
                validateTime[idS][`${itFree.position}`] = {
                  isError: itFree["endTime"]?.nextDay ? true : false,
                  message: itFree["endTime"]?.nextDay
                    ? t("IDS_START_END_TIME_SAME_DAY")
                    : "",
                  checkRules: true,
                };
              }
            });
          }
        });
      }
    });

    setValidateTime({
      ...validateTime,
    });
  }, [dataUser]);

  /* Xoá buổi học */
  const onDeleteScheduleDay = (itemIndex: any, idxSchedule: any) => {
    setDataUser((prev: any) => {
      prev["schedules"][itemIndex]["scheduleDays"] = prev["schedules"][
        itemIndex
      ]["scheduleDays"].filter((e: any, index: any) => {
        return index !== idxSchedule;
      });
      return { ...prev };
    });
  };
  const onChangePricing = (idx: number, value: any, attr: string) => {
    setDataUser((prev: any) => {
      prev["schedules"][idx][attr] = value;
      return { ...prev };
    });
    onValidateScheduleIndex();
  };

  return (
    <div className="py-4 md:py-5">
      <TitleComponent title={`4. ${t("IDS_SCHEDULED_CLASSES")}`}>
        <div className="flex flex-col gap-3 md:gap-4">
          {dataUser?.schedules && dataUser.schedules.length
            ? dataUser?.schedules.map((item: any, idx: number) => {
                return (
                  <CollapseCompoment
                    title={`${t("IDS_CLASS_SCHEDULE")} ${idx + 1}`}
                    onDeleteCallback={() => onDeleteSchedule(idx, item.index)}
                    key={idx}
                  >
                    <div className="px-3 pt-3 pb-4 md:px-6 md:pt-3 md:pb-6">
                      <div className="flex flex-col gap-4 md:gap-6">
                        <div className="text-14-20 font-inter-400 italic">
                          * {t("IDS_WEEKLY_RECURRING_SCHEDULE")}
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="flex-1 flex flex-col ">
                            <div className="text-14-20 lg:text-16-24 font-inter-500 w-[120px] pb-2">
                              <span>
                                {t("IDS_START_DATE")}{" "}
                                <span className="ml-1 text-sec-7">*</span>
                              </span>
                            </div>
                            <div className="flex-1">
                              <div className="w-full">
                                <MyDatePicker
                                  position={"left"}
                                  height="h-9 lg:h-10"
                                  onChange={(date) => {
                                    setDataUser((prev: any) => {
                                      prev["schedules"][idx]["startDate"] =
                                        date?.toISOString();
                                      return { ...prev };
                                    });
                                  }}
                                  placeholder="dd/mm/yyyy"
                                  placeholderSize={"text-14-20"}
                                  padding={"px-3 py-1 lg:px-4 lg:py-[7px]"}
                                  value={
                                    item?.startDate && new Date(item?.startDate)
                                  }
                                  afterDate={subDays(new Date(), 1)}
                                />
                              </div>
                            </div>
                          </div>
                          <CustomInputNumberRangeComponent
                            label={t("IDS_STUDENTS_COUNT")}
                            attribute={"maxClassSize"}
                            secondAttribute={"minClassSize"}
                            dataAttribute={item.maxClassSize}
                            secondDataAttribute={item.minClassSize}
                            data={dataUser}
                            setValidate={setValidatePricing}
                            validate={validatePricing}
                            placeholder={`${t("IDS_EXAMPLE")} 5, 5-7`}
                            suffix={
                              <div className="text-14-20 font-inter-700 text-black">
                                {t("IDS_STUDENTS_CAP")}
                              </div>
                            }
                            isRequired
                            indexInput={idx}
                            onChangeCallback={onChangeSizeClass}
                            maxLength={9}
                          />
                          <CustomInputNumberComponent
                            label={t("IDS_LESSONS_COUNT")}
                            attribute={"totalLessons"}
                            dataAttribute={item.totalLessons}
                            data={dataUser}
                            setValidate={setValidate}
                            validate={validatePricing}
                            placeholder={"0"}
                            suffix={
                              <div className="text-14-20 font-inter-700 text-black">
                                {t("IDS_SESSIONS_SHORT")}
                              </div>
                            }
                            indexInput={idx}
                            onChangeCallback={onChangePricing}
                            multiValidate
                            maxLength={6}
                            isRequired
                          />
                        </div>
                        <div className="flex flex-col gap-2 md:gap-4">
                          {item.scheduleDays && item.scheduleDays.length
                            ? item.scheduleDays.map((e: any, index: number) => {
                                return (
                                  <ScheduleDayComponent
                                    dataUser={dataUser}
                                    dataItem={
                                      dataUser?.schedules &&
                                      dataUser?.schedules[idx]
                                        ? dataUser?.schedules[idx]
                                            ?.scheduleDays || {}
                                        : {}
                                    }
                                    setDataUser={onChangeScheduleDay}
                                    setValidate={setValidate}
                                    validate={undefined}
                                    index={idx}
                                    indexScheduleDays={index}
                                    onDelete={onDeleteScheduleDay}
                                    onChangeScheduleDayTimePicker={
                                      onChangeScheduleDayTimePicker
                                    }
                                    key={index}
                                    validateTime={validateTime}
                                    setValidateTime={setValidateTime}
                                    canDelete={
                                      item.scheduleDays.length == 1 &&
                                      index == 0
                                        ? false
                                        : true
                                    }
                                  />
                                );
                              })
                            : null}
                          <div className="md:pl-[121px]">
                            <button
                              className="flex gap-1 text-14-20 font-inter-500 text-secondaryV3"
                              onClick={() => onAddScheduleDay(idx)}
                            >
                              <p>+</p>
                              <p
                                className="underline"
                                style={{ textUnderlineOffset: "2px" }}
                              >
                                {t("IDS_ADD_LESSON")}
                              </p>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CollapseCompoment>
                );
              })
            : null}
          <button
            className="flex gap-1 text-14-20 font-inter-500 text-secondaryV3"
            onClick={onAddSchedule}
          >
            <p>+</p>
            <p className="underline" style={{ textUnderlineOffset: "2px" }}>
              {t("IDS_ADD_SCHEDULE")}
            </p>
          </button>
        </div>
      </TitleComponent>
    </div>
  );
};

export default AddScheduleComponent;
