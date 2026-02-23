import IcClose from "@mfc/assests/icons/IcCloseGray.svg";
import { WEEKDAYS_CONSTANT } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { customDate, doListsOverlap } from "@mfc/helpers/utils/validate";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { TimeRangeProps } from "@mfc/nobi-components/common/filter/FilterTime";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { CopyDailyFreeTimeComponent } from "../CopyDailyFreeTimeComponent";
import { CustomDatePickerComponent } from "../CustomDatePickerComponent";
import CustomSelectComponent from "../CustomSelectComponent";
import { CustomTimePickerComponent } from "../CustomTimePickerComponent";
import CustomTimeZoneComponent from "../CustomTimeZoneComponent";
import TitleComponent from "../TitleComponent";
interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  hiddenBorderBottom?: boolean;
  dailyFreeTime: any;
  setDailyFreeTime: Function;
  listTimezone: Array<any>;
  setValidateDailyFreeTime: Function;
  validateDailyFreeTime: any;
}

const EditEmptyCalendarComponent = (props: Props) => {
  const {
    listTimezone,
    dataUser,
    setDataUser,
    setValidate,
    validate,
    hiddenBorderBottom,
    setDailyFreeTime,
    dailyFreeTime,
    setValidateDailyFreeTime,
    validateDailyFreeTime,
  } = props;
  const [timeRange, setTimeRange] = useState<TimeRangeProps>({
    fromDate: undefined,
    toDate: undefined,
  });

  const [hideValue, setHideValue] = useState(true);
  const t = useTranslations();
  useEffect(() => {
    setTimeRange({
      fromDate: dataUser["startAt"],
      toDate: dataUser["endAt"],
    });
  }, [dataUser]);

  const onAddFreeTime = (code: string) => {
    let listData = [
      ...dailyFreeTime[code],
      {
        startTime: {
          hour: null,
          minute: null,
          valueTimeString: null,
        },
        endTime: {
          hour: null,
          minute: null,
          valueTimeString: null,
        },
      },
    ];
    setDailyFreeTime((prev: any) => {
      prev[code] = [...listData];
      return { ...prev };
    });
  };
  const onRemoveFreeTime = (code: string, idx: number) => {
    dailyFreeTime[code] && dailyFreeTime[code].splice(idx, 1);
    setDailyFreeTime({ ...dailyFreeTime });
  };
  const onCheckboxFreeTime = (code: string) => {
    if (dailyFreeTime[code] && dailyFreeTime[code].length) {
      setDailyFreeTime((prev: any) => {
        prev[code] = [];
        return { ...prev };
      });
    } else {
      setDailyFreeTime((prev: any) => {
        prev[code] = [
          {
            startTime: {
              hour: null,
              minute: null,
              valueTimeString: null,
            },
            endTime: {
              hour: null,
              minute: null,
              valueTimeString: null,
            },
          },
        ];
        return { ...prev };
      });
    }
  };
  const TEACHER_ITERATION_TIME = [
    {
      label: "1 " + t("IDS_WEEK"),
      value: "1weeks",
      range: 7,
      type: "weeks",
      fromDate: new Date(),
      toDate: new Date(new Date().setDate(new Date().getDate() + 7)),
    },
    {
      label: "2 " + t("IDS_WEEK"),
      value: "2weeks",
      range: 14,
      type: "weeks",
      fromDate: new Date(),
      toDate: new Date(new Date().setDate(new Date().getDate() + 14)),
    },
    {
      label: "3 " + t("IDS_WEEK"),
      value: "3weeks",
      range: 21,
      type: "weeks",
      fromDate: new Date(),
      toDate: new Date(new Date().setDate(new Date().getDate() + 21)),
    },
    {
      label: "4 " + t("IDS_WEEK"),
      value: "4weeks",
      range: 28,
      type: "weeks",
      fromDate: new Date(),
      toDate: new Date(new Date().setDate(new Date().getDate() + 28)),
    },
    {
      label: "1 " + t("IDS_MONTH_UNCAP"),
      value: "1months",
      range: 1,
      type: "months",
      fromDate: new Date(),
      toDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
    },
    {
      label: "2 " + t("IDS_MONTH_UNCAP"),
      value: "2months",
      range: 2,
      type: "months",
      fromDate: new Date(),
      toDate: new Date(new Date().setMonth(new Date().getMonth() + 2)),
    },
    {
      label: "3 " + t("IDS_MONTH_UNCAP"),
      value: "3months",
      range: 3,
      type: "months",
      fromDate: new Date(),
      toDate: new Date(new Date().setMonth(new Date().getMonth() + 3)),
    },
    {
      label: "6 " + t("IDS_MONTH_UNCAP"),
      value: "6months",
      range: 6,
      type: "months",
      fromDate: new Date(),
      toDate: new Date(new Date().setMonth(new Date().getMonth() + 6)),
    },
    {
      label: "1 " + t("IDS_YEAR_UNCAP"),
      value: "1year",
      range: 1,
      type: "years",
      fromDate: new Date(),
      toDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
    },
    { label: t("IDS_OPTION"), value: "option" },
  ];

  //disbled Thời gan lặp
  const disabledIterationTime = useMemo(() => {
    let disabled = true;
    (WEEKDAYS_CONSTANT || [])
      .map((v) => ({ ...v, label: t(v.label) }))
      .map((it) => {
        if (dailyFreeTime[it.code] && dailyFreeTime[it.code].length) {
          disabled = false;
          return;
        }
      });
    return disabled;
  }, [dailyFreeTime]);

  useEffect(() => {
    if (disabledIterationTime) {
      setDataUser((prev: any) => ({
        ...prev,
        iterationTime: null,
      }));
    }
  }, [disabledIterationTime]);

  useEffect(() => {
    (WEEKDAYS_CONSTANT || [])
      .map((v) => ({ ...v, label: t(v.label) }))
      .map((it) => {
        validateDailyFreeTime[it.code] = {};
        // check validate overlap last item
        let lastIndex: number = -1;
        let preIndex: number;
        if (dailyFreeTime[it.code] && dailyFreeTime[it.code].length) {
          dailyFreeTime[it.code].map((itFree: any, idx: number) => {
            if (
              itFree["startTime"]?.hour != null ||
              itFree["startTime"]?.minute != null ||
              itFree["endTime"]?.hour != null ||
              itFree["endTime"]?.minute != null
            ) {
              if (
                (itFree["startTime"]?.hour != null &&
                  itFree["endTime"]?.hour == null) ||
                (itFree["endTime"]?.hour != null &&
                  itFree["startTime"]?.hour == null)
              ) {
                validateDailyFreeTime[it.code][`${idx}`] = {
                  isError: true,
                  message: t("IDS_ENTER_FREE_TIME"),
                  checkRules: false,
                };
              } else {
                if (
                  Number(
                    itFree["startTime"]?.hour * 60 + itFree["startTime"]?.minute
                  ) +
                    30 >
                  Number(
                    itFree["endTime"]?.hour * 60 + itFree["endTime"]?.minute
                  )
                ) {
                  validateDailyFreeTime[it.code][`${idx}`] = {
                    isError: true,
                    message: t("IDS_MIN_30_MINUTES"),
                    checkRules: true,
                  };
                } else {
                  validateDailyFreeTime[it.code][`${idx}`] = {
                    isError: false,
                    message: "",
                    checkRules: true,
                  };
                }
              }
            }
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
                customDate(itFree["endTime"]?.hour, itFree["endTime"]?.minute),
                dailyFreeTime[it.code],
                idx
              );

              if (check) {
                preIndex = lastIndex;
                lastIndex = idx;
                // setValidate overlap last item
                validateDailyFreeTime[it.code][`${lastIndex}overlap`] = {
                  isError: check,
                  message: check ? t("IDS_OVERLAPPING_TIME") : "",
                  checkRules: true,
                };
                validateDailyFreeTime[it.code][`${preIndex}overlap`] = {
                  isError: false,
                  message: false,
                  checkRules: false,
                };
              }
            }
          });
        } else {
          validateDailyFreeTime[it.code] = {};
        }
        setValidateDailyFreeTime({
          ...validateDailyFreeTime,
        });
      });
  }, [dailyFreeTime]);

  const calculatorDate = (date: Date, type: string, range: number) => {
    let newDate = new Date(date);
    if (type === "weeks") {
      return new Date(newDate.setDate(newDate.getDate() + range));
    }
    if (type === "months") {
      return new Date(newDate.setMonth(newDate.getMonth() + range));
    }
    return new Date(newDate.setFullYear(newDate.getFullYear() + range));
  };
  const onSelectIterationTime = (val: any) => {
    let from: any = undefined;
    let to: any = undefined;
    if (val !== "option") {
      let obj = TEACHER_ITERATION_TIME.filter((it) => it.value == val)[0] || {};
      from = obj.fromDate;
      to = obj.toDate;
      setDataUser((prev: any) => {
        prev["startAt"] =
          !isEmpty(prev["startAt"]) && prev["startAt"] >= from
            ? prev["startAt"]
            : from;
        prev["endAt"] =
          !isEmpty(prev["startAt"]) && prev["startAt"] >= from
            ? calculatorDate(prev["startAt"], obj.type || "", obj.range || 0)
            : to;
        return { ...prev };
      });
      // setTimeRange((prev: any) => {
      //   return {
      //     fromDate: (!isEmpty(prev["fromDate"]) && prev["fromDate"] >= from) ? prev["fromDate"] : from,
      //     toDate: (!isEmpty(prev["fromDate"]) && prev["fromDate"] >= from) ? calculatorDate(prev["fromDate"], obj.type || "", obj.range || 0) : to,
      //   };
      // });
      return;
    }

    // setTimeRange((prev: any) => {
    //   return {
    //     fromDate: from,
    //     toDate: to,
    //   };
    // });
    setDataUser((prev: any) => {
      prev["startAt"] = from;
      prev["endAt"] = to;
      return { ...prev };
    });
  };

  return (
    <div
      className={clsx(
        `py-4 lg:py-5`,
        hiddenBorderBottom ? "" : "border-b border-gray-1D"
      )}
    >
      <TitleComponent title={`4. ${t("IDS_EMPTY_SCHEDULE")}`} open>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col gap-2">
            <div className="lg:max-w-[380px]">
              <CustomTimeZoneComponent
                label={t("IDS_TIMEZONE")}
                fontBold="font-inter-700"
                listOption={listTimezone}
                attribute={"timeZone"}
                dataAttribute={dataUser["timeZone"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_TIMEZONE")}
                isRequired
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:gap-5">
            <div className="min-w-[120px] text-14-20 lg:text-16-24 font-inter-700">
              {t("IDS_FREE_TIME")} <span className={"text-sec-7"}>*</span>
            </div>

            <div className="flex flex-col gap-3 lg:gap-2">
              {(WEEKDAYS_CONSTANT || [])
                .map((v) => ({ ...v, label: t(v.label) }))
                .map((it, idx) => {
                  return (
                    <div
                      key={idx}
                      className="flex  items-start md:items-center gap-3 lg:gap-4 flex-1 flex-col lg:flex-row"
                    >
                      <CustomCheckbox
                        // alignItems="center"
                        key={idx}
                        label={
                          <div className="text-14-20 min-w-[80px] lg:text-16-24 font-inter-500 text-black lg:m-auto mt-0.5">
                            {it.label}
                          </div>
                        }
                        onClickCheckBox={(el: any) => {
                          onCheckboxFreeTime(it.code);
                        }}
                        checkbox={
                          dailyFreeTime[it.code] &&
                          dailyFreeTime[it.code].length
                            ? true
                            : false
                        }
                      />
                      {dailyFreeTime[it.code] &&
                      dailyFreeTime[it.code].length ? (
                        <div className="flex flex-col gap-3 lg:gap-2 ">
                          {dailyFreeTime[it.code].map(
                            (it1: any, idx1: number) => {
                              return (
                                <div
                                  key={idx1}
                                  className="flex flex-col gap-2 lg:max-w-[324px]"
                                >
                                  <div className="flex flex-1">
                                    <div className="flex-1 flex flex-col lg:gap-2">
                                      <div className="flex gap-2 items-center">
                                        <span className="text-14-20 lg:text-16-24">
                                          {t("IDS_FROM")}
                                        </span>
                                        <CustomTimePickerComponent
                                          label={null}
                                          dataAttribute={it1["startTime"]}
                                          dataItem={it1}
                                          listData={dailyFreeTime[it.code]}
                                          setData={setDailyFreeTime}
                                          fontSizePlace="text-12-16"
                                          attribute={it.code}
                                          idxSub={idx1}
                                          subAttribute="startTime"
                                          validate={validateDailyFreeTime}
                                          setValidate={setValidateDailyFreeTime}
                                        />
                                        {/* <Image
                                        src={IcLineGray.src}
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="cursor-pointer"
                                      /> */}
                                        <span className="text-14-20 lg:text-16-24">
                                          {t("IDS_TO_CAP")}
                                        </span>
                                        <CustomTimePickerComponent
                                          label={null}
                                          dataItem={it1}
                                          listData={dailyFreeTime[it.code]}
                                          dataAttribute={it1["endTime"]}
                                          setData={setDailyFreeTime}
                                          fontSizePlace="text-12-16"
                                          attribute={it.code}
                                          idxSub={idx1}
                                          subAttribute="endTime"
                                          validate={validateDailyFreeTime}
                                          setValidate={setValidateDailyFreeTime}
                                        />
                                        <Image
                                          src={IcClose.src}
                                          alt=""
                                          onClick={() =>
                                            onRemoveFreeTime(it.code, idx1)
                                          }
                                          width={16}
                                          height={16}
                                          className="cursor-pointer"
                                        />
                                      </div>
                                      {validateDailyFreeTime[`${it.code}`] &&
                                        (validateDailyFreeTime[`${it.code}`][
                                          `${idx1}`
                                        ]?.isError ||
                                          validateDailyFreeTime[`${it.code}`][
                                            `${idx1}overlap`
                                          ]?.isError) && (
                                          <div className="lg:w-[90%] flex-1 mt-1 lg:mt-0">
                                            {validateDailyFreeTime[
                                              `${it.code}`
                                            ][`${idx1}`]?.isError ? (
                                              <MessageError
                                                isError={
                                                  validateDailyFreeTime[
                                                    `${it.code}`
                                                  ][`${idx1}`]?.isError || false
                                                }
                                                message={
                                                  validateDailyFreeTime[
                                                    `${it.code}`
                                                  ][`${idx1}`]?.message || ""
                                                }
                                                textSize="text-12-16"
                                                textColor={`${
                                                  validateDailyFreeTime[
                                                    `${it.code}`
                                                  ][`${idx1}`]?.checkRules ==
                                                  false
                                                    ? "text-neutral-45"
                                                    : "text-red-error"
                                                }`}
                                              />
                                            ) : (
                                              <MessageError
                                                isError={
                                                  validateDailyFreeTime[
                                                    `${it.code}`
                                                  ][`${idx1}overlap`]
                                                    ?.isError || false
                                                }
                                                message={
                                                  validateDailyFreeTime[
                                                    `${it.code}`
                                                  ][`${idx1}overlap`]
                                                    ?.message || ""
                                                }
                                                textSize="text-12-16"
                                              />
                                            )}
                                          </div>
                                        )}
                                    </div>
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>
                      ) : null}
                      {dailyFreeTime[it.code] &&
                      dailyFreeTime[it.code].length ? (
                        <div className="flex gap-4 lg:pl-[29px] text-14-20 lg:text-16-24 font-inter-500 flex-1">
                          <div className="text-secondaryV3 ">
                            <div
                              className="flex gap-1 cursor-pointer"
                              onClick={() => onAddFreeTime(it.code)}
                            >
                              <span>+</span>
                              <span className="underline">
                                {t("IDS_ADD_TIME")}{" "}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-1 items-start text-secondaryV3">
                            <CopyDailyFreeTimeComponent
                              dailyFreeTime={dailyFreeTime}
                              setDailyFreeTime={setDailyFreeTime}
                              clickCurrent={it.code}
                            />
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
            </div>
          </div>
          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row">
            <div className="flex-1 lg:max-w-[390px]">
              <CustomSelectComponent
                label={t("IDS_REPEAT_TIME")}
                listOption={TEACHER_ITERATION_TIME}
                disabled={disabledIterationTime}
                attribute={"iterationTime"}
                dataAttribute={dataUser["iterationTime"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_REPEAT_TIME")}
                hiddenSearch
                onSelect={(val: any) => {
                  onSelectIterationTime(val);
                }}
                isShowTop
                isRequired
              />
            </div>
            {dataUser["iterationTime"] && !disabledIterationTime ? (
              <div className="flex flex-col gap-2 flex-1">
                <div className={`text-14-20 font-inter-500 lg:text-16-24 `}>
                  {t("IDS_RECURRING_TIME_PERIOD")}
                </div>

                <div className="flex gap-2 flex-1">
                  <CustomDatePickerComponent
                    onChange={(date) => {
                      let obj: any =
                        TEACHER_ITERATION_TIME.filter(
                          (it) => it.value == dataUser["iterationTime"]
                        )[0] || {};

                      setDataUser((prev: any) => {
                        prev["startAt"] = date;
                        prev["endAt"] =
                          dataUser["iterationTime"] !== "option"
                            ? calculatorDate(
                                date,
                                obj.type || "",
                                obj.range || 0
                              )
                            : prev["endAt"];
                        return { ...prev };
                      });
                      // setTimeRange((prev: any) => {
                      //   return {
                      //     fromDate: date,
                      //     toDate: dataUser['iterationTime'] !== "option" ? calculatorDate(date, obj.type || "", obj.range || 0) : prev?.toDate,
                      //   };
                      // });

                      setHideValue(false);
                    }}
                    hideValue={hideValue}
                    setHideValue={setHideValue}
                    value={timeRange?.fromDate}
                    placeholder={t("IDS_START_DATE")}
                    afterDate={
                      new Date(new Date().setDate(new Date().getDate() - 1))
                    }
                    beforeDate={timeRange?.toDate}
                  />
                  <CustomDatePickerComponent
                    onChange={(date) => {
                      setDataUser((prev: any) => {
                        prev["endAt"] = date;
                        return { ...prev };
                      });
                      // setTimeRange((prev: any) => {
                      //   return {
                      //     fromDate: prev?.fromDate,
                      //     toDate: date,
                      //   };
                      // });
                      setHideValue(false);
                    }}
                    hideValue={hideValue}
                    setHideValue={setHideValue}
                    value={timeRange?.toDate}
                    placeholder={t("IDS_END_DATE")}
                    disabled={dataUser["iterationTime"] != "option"}
                    afterDate={timeRange?.fromDate || new Date()}
                    // beforeDate={new Date()}
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default EditEmptyCalendarComponent;
