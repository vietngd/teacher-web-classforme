import { WEEKDAYS_CONSTANT } from "@mfc/helpers/constants/constants";
import TitleComponent from "../TitleComponent";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { CustomTimePickerComponent } from "../CustomTimePickerComponent";
import Image from "next/image";
import IcLineGray from "@mfc/assests/icons/IcLineGray.svg";
import CustomSelectComponent from "../CustomSelectComponent";
import { CustomDatePickerComponent } from "../CustomDatePickerComponent";
import { useTranslations } from "next-intl";

interface Props {
  detailProfile: any;
  dailyFreeTime: any;
}

const ViewEmptyCalendarComponent = (props: Props) => {
  const { detailProfile, dailyFreeTime } = props;
  const t = useTranslations();
  return (
    <div className="pt-5 lg:pt-6">
      <TitleComponent title={`4. ${t("IDS_EMPTY_SCHEDULE")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col gap-2 lg:flex-row lg:gap-6">
            <div className="lg:min-w-[120px] text-14-20 lg:text-16-24 font-inter-700">
              {t("IDS_TIMEZONE")}{" "}
            </div>
            <div className="text-14-20 lg:text-16-24 font-inter-500">
              {detailProfile["timeZone"] || "-"}
            </div>
          </div>
          <div className="flex flex-col gap-2 lg:gap-5">
            <div className="min-w-[120px] text-14-20 lg:text-16-24 font-inter-700">
              {t("IDS_FREE_TIME")}{" "}
            </div>
            <div className="flex flex-col gap-3 lg:gap-2">
              {WEEKDAYS_CONSTANT.map((v) => ({ ...v, label: t(v.label) })).map(
                (it, idx) => {
                  return (
                    <div
                      key={idx}
                      className="flex items-start md:items-center gap-3 lg:gap-4 flex-1 flex-col lg:flex-row"
                    >
                      <CustomCheckbox
                        // alignItems="center"
                        key={idx}
                        label={
                          <div className="text-14-20 min-w-[80px] lg:text-16-24 font-inter-500 text-black lg:m-auto mt-0.5">
                            {it.label}
                          </div>
                        }
                        onClickCheckBox={(el: any) => {}}
                        disable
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
                                          setData={() => {}}
                                          fontSizePlace="text-12-16"
                                          attribute={it.code}
                                          idxSub={idx1}
                                          subAttribute="startTime"
                                          validate={{}}
                                          setValidate={() => {}}
                                          disabled
                                        />
                                        {/* <Image src={IcLineGray.src} alt=""
                                            width={16} height={16} className="cursor-pointer"
                                          /> */}
                                        <span className="text-14-20 lg:text-16-24">
                                          {t("IDS_TO_CAP")}
                                        </span>

                                        <CustomTimePickerComponent
                                          label={null}
                                          dataItem={it1}
                                          listData={dailyFreeTime[it.code]}
                                          dataAttribute={it1["endTime"]}
                                          setData={() => {}}
                                          fontSizePlace="text-12-16"
                                          attribute={it.code}
                                          idxSub={idx1}
                                          subAttribute="endTime"
                                          validate={{}}
                                          setValidate={() => {}}
                                          disabled
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>
                      ) : null}
                    </div>
                  );
                }
              )}
            </div>
          </div>
          <div>
            {detailProfile["iterationTime"] ? (
              <div className="flex flex-col gap-4 lg:flex-row">
                {/*<div className="flex-1">*/}
                {/*  <CustomSelectComponent*/}
                {/*    label="Thời gian lặp"*/}
                {/*    listOption={[*/}
                {/*      { label: "1 tuần", value: "1weeks" },*/}
                {/*      { label: "2 tuần", value: "2weeks" },*/}
                {/*      { label: "3 tuần", value: "3weeks" },*/}
                {/*      { label: "1 tháng", value: "1months" },*/}
                {/*      { label: "2 tháng", value: "2months" },*/}
                {/*      { label: "3 tháng", value: "3months" },*/}
                {/*      { label: "6 tháng", value: "6months" },*/}
                {/*      { label: "1 năm", value: "1year" },*/}
                {/*      { label: "Tùy chọn", value: "option" },*/}
                {/*    ]}*/}
                {/*    disabled*/}
                {/*    attribute={"iterationTime"}*/}
                {/*    dataAttribute={detailProfile["iterationTime"]}*/}
                {/*    setData={() => { }}*/}
                {/*    data={{}}*/}
                {/*    setValidate={() => { }}*/}
                {/*    validate={{}}*/}
                {/*    placeholder={""}*/}
                {/*    hiddenSearch*/}
                {/*  // isRequired*/}
                {/*  />*/}
                {/*</div>*/}
                <div className="flex flex-col gap-2">
                  <div className={`text-14-20 font-inter-500 lg:text-16-24 `}>
                    {t("IDS_RECURRING_TIME_PERIOD")}
                  </div>
                  <div className="flex gap-2 flex-1">
                    <CustomDatePickerComponent
                      onChange={(date) => {}}
                      value={new Date(detailProfile.freeSchedule?.startAt)}
                      placeholder=""
                      disabled
                    />
                    <CustomDatePickerComponent
                      onChange={(date) => {}}
                      value={new Date(detailProfile.freeSchedule?.endAt)}
                      placeholder=""
                      disabled
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-16-24 font-inter-500 pb-2">
                  {t("IDS_REPEAT_TIME")}
                </div>

                <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                  -
                </div>
              </div>
            )}
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default ViewEmptyCalendarComponent;
