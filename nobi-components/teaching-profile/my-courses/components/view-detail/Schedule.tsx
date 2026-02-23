import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { isEmpty } from "@mfc/helpers/utils/common";
import CollapseCompoment from "@mfc/nobi-components/teaching-profile/my-courses/components/common/CollapseCompoment";
import Image from "next/image";
import ClockGray from "@mfc/assests/icons/ClockGray.svg";
import * as React from "react";
import { formatTime } from "@mfc/helpers/utils/calendar";
import CalendarGray from "@mfc/assests/icons/CalendarGray.svg";
import { format } from "date-fns";
import { DateTimeFormat } from "@mfc/helpers/constants/constants";
import CaretDownDisabled from "@mfc/assests/icons/CaretDownDisabled.svg";
// import CustomSelectComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSelectComponent";
// import { CustomTimePickerComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/common/CustomTimePickerComponent";
import { useTranslations } from "next-intl";
import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import CustomInputNumberRangeComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberRangeComponent";

interface Props {
  detailCourse: any;
  isCollapse?: boolean;
}

export const ScheduleComponent = (props: Props) => {
  const t = useTranslations();
  const { detailCourse, isCollapse = true } = props;
  const renderTime = (label: string, time: string) => {
    let arr: Array<any> = time?.trim()?.split(":") || [];
    let valueTimeString: string = formatTime(arr[0], arr[1]);
    return (
      <div className={"flex flex-col gap-2"}>
        <p className="lg:text-16-24 text-14-20 font-inter-500">{label}</p>
        <div className="flex border-gray-1D bg-disabled justify-between border font-inter-400 rounded items-center px-3 py-2 lg:px-4 lg:py-2">
          <span
            className={"text-14-20 lg:text-16-24 text-gray-5c5c5c text-center"}
          >
            {valueTimeString}
          </span>
          <Image
            src={ClockGray.src}
            width={24}
            height={24}
            alt=""
            className={
              "text-black fill-gray-100 cursor-pointer w-[20px] h-[20px] lg:w-[24px] lg:h-[24px]"
            }
          />
        </div>
      </div>
    );
  };

  const renderSchedule = (label: string, data: string) => {
    let listOption = [
      { label: t("IDS_MONDAY"), value: "MONDAY" },
      { label: t("IDS_TUESDAY"), value: "TUESDAY" },
      { label: t("IDS_WEDNESDAY"), value: "WEDNESDAY" },
      { label: t("IDS_THURSDAY"), value: "THURSDAY" },
      { label: t("IDS_FRIDAY"), value: "FRIDAY" },
      { label: t("IDS_SATURDAY"), value: "SATURDAY" },
      { label: t("IDS_SUNDAY"), value: "SUNDAY" },
    ];
    let value: string = (listOption || []).filter((it) => it.value == data)[0]
      ?.label;
    return (
      <div className={"flex flex-col gap-2"}>
        <p className="lg:text-16-24 text-14-20 font-inter-500">{label}</p>
        <div className="flex border-gray-1D bg-disabled justify-between border font-inter-400 rounded items-center px-3 py-2 lg:px-4 lg:py-2">
          <span
            className={"text-14-20 lg:text-16-24 text-gray-5c5c5c text-center"}
          >
            {value}
          </span>
          <Image
            src={CaretDownDisabled.src}
            width={24}
            height={24}
            alt=""
            className={
              "text-black fill-gray-100 cursor-pointer w-[20px] h-[20px] lg:w-[24px] lg:h-[24px]"
            }
          />
        </div>
      </div>
    );
  };

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed">
      <TitleComponent
        isCollapse={isCollapse}
        title={`4. ${t("IDS_SCHEDULED_CLASSES")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col gap-4">
            {!isEmpty(detailCourse?.schedules) ? (
              detailCourse?.schedules.map((item: any, idx: number) => {
                return (
                  <CollapseCompoment
                    title={`${t("IDS_CLASS_SCHEDULE")} ${idx + 1}`}
                    key={idx}
                  >
                    <div className="px-3 pt-3 pb-4 lg:px-6 lg:pt-3 lg:pb-6">
                      <div className="text-14-20 font-inter-400 italic">
                        * {t("IDS_WEEKLY_RECURRING_SCHEDULE")}
                      </div>
                      <div className="grid grid-cols-3 gap-4 lg:gap-6">
                        <div className="grid grid-cols-3 lg:gap-6 gap-4 col-span-3">
                          <CustomInputNumberComponent
                            label={t("IDS_LESSONS_COUNT")}
                            attribute={"totalLessons"}
                            dataAttribute={item.totalLessons}
                            data={detailCourse}
                            setValidate={() => {}}
                            validate={null}
                            placeholder={"0"}
                            suffix={
                              <div className="text-14-20 font-inter-700 text-black">
                                {t("IDS_SESSIONS_SHORT")}
                              </div>
                            }
                            indexInput={idx}
                            onChangeCallback={() => {}}
                            multiValidate
                            maxLength={12}
                            disabled={true}
                          />
                          <CustomInputNumberRangeComponent
                            label={t("IDS_STUDENTS_COUNT")}
                            attribute={"maxClassSize"}
                            secondAttribute={"minClassSize"}
                            dataAttribute={item.maxClassSize}
                            secondDataAttribute={item.minClassSize}
                            data={detailCourse}
                            setValidate={() => {}}
                            validate={null}
                            placeholder={"Ví dụ: 5, 5-7"}
                            suffix={
                              <div className="text-14-20 font-inter-700 text-black">
                                {t("IDS_STUDENTS")}
                              </div>
                            }
                            indexInput={idx}
                            onChangeCallback={() => {}}
                            disabled={true}
                          />
                        </div>
                        <div className="col-span-1">
                          <div className="flex-1 flex flex-col  gap-2">
                            <div className="text-14-20 lg:text-16-24 font-inter-500 w-full lg:w-[107px] pb-2 lg:pb-0">
                              {t("IDS_START_DATE")}
                            </div>
                            <div className="flex-1 w-full">
                              <div className="w-full">
                                <div
                                  className={`border-gray-1D h-10 border-separate bg-disabled border font-inter-400 rounded flex justify-between items-center px-3 py-2 lg:px-4 lg:py-[6px]`}
                                >
                                  <span
                                    className={
                                      "text-14-20 lg:text-16-24 text-gray-5c5c5c text-center"
                                    }
                                  >
                                    {item?.startDate
                                      ? format(
                                          new Date(item?.startDate),
                                          DateTimeFormat.DAY_MONTH_YEAR
                                        )
                                      : ""}
                                  </span>
                                  <Image
                                    width={24}
                                    height={24}
                                    src={CalendarGray.src}
                                    alt=""
                                    className={
                                      "text-black fill-gray-1 cursor-pointer w-[16px] h-[16px] lg:w-[24px] lg:h-[24px] "
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {item?.endDate && (
                          <div className="flex-1 flex flex-col  gap-2">
                            <div className="text-14-20 lg:text-16-24 font-inter-500 w-full lg:w-[107px] pb-2 lg:pb-0">
                              {t("IDS_END_DATE")}
                            </div>
                            <div className="flex-1 w-full">
                              <div className="w-full">
                                <div
                                  className={`border-gray-1D bg-disabled h-10 border font-inter-400 rounded flex justify-between items-center px-3 py-2 lg:px-4 lg:py-2`}
                                >
                                  <span
                                    className={
                                      "text-14-20 lg:text-16-24 text-gray-5c5c5c text-center"
                                    }
                                  >
                                    {item?.endDate
                                      ? format(
                                          new Date(item?.endDate),
                                          DateTimeFormat.DAY_MONTH_YEAR
                                        )
                                      : ""}
                                  </span>
                                  <Image
                                    width={24}
                                    height={24}
                                    src={CalendarGray.src}
                                    alt=""
                                    className={
                                      "text-black fill-gray-1 cursor-pointer w-[16px] h-[16px] lg:w-[24px] lg:h-[24px] "
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div className="flex col-span-3 flex-col gap-4">
                          {!isEmpty(item?.scheduleDays) &&
                            item?.scheduleDays?.map((e: any, index: number) => {
                              return (
                                <div
                                  className="flex lg:flex-row items-center flex-wrap border lg:border-0 rounded p-3 lg:p-0 gap-4"
                                  key={index}
                                >
                                  <div className="text-14-20 lg:text-16-24 font-inter-500 w-full lg:w-[105px]">
                                    {`${t("IDS_SESSIONS_SHORT_CAP")} ${
                                      index + 1
                                    }`}
                                  </div>
                                  <div className="flex-1 flex flex-col gap-6 lg:flex-row">
                                    <div className="w-full items-end flex flex-1 space-x-2">
                                      <div className="w-1/2">
                                        {renderSchedule(
                                          t("IDS_START_TIME"),
                                          e?.dayOfWeek
                                        )}
                                      </div>
                                      <div className="w-1/2">
                                        {renderTime("", e?.startTime)}
                                      </div>
                                    </div>
                                    <div className="w-full items-end flex flex-1 space-x-2">
                                      <div className="w-1/2">
                                        {renderSchedule(
                                          t("IDS_END_TIME"),
                                          e?.dayOfWeek
                                        )}
                                      </div>
                                      <div className="w-1/2">
                                        {renderTime("", e?.endTime)}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  </CollapseCompoment>
                );
              })
            ) : (
              <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                -
              </div>
            )}
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};
