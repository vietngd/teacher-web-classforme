import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { isEmpty } from "@mfc/helpers/utils/common";
import CustomSelectComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSelectComponent";
import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import CustomInputNumberRangeComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberRangeComponent";
import CollapseCompoment from "@mfc/nobi-components/teaching-profile/my-courses/components/common/CollapseCompoment";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

interface Props {
  detailCourse: any;
  isCollapse?: boolean;
  noPaddingBottom?: boolean;
}

export const PricingsComponent = (props: Props) => {
  const { detailCourse, isCollapse = true, noPaddingBottom = false } = props;
  const [listSchedule, setListSchedule] = useState<Array<any>>([]);
  const t = useTranslations();
  useEffect(() => {
    let arr: any = [];
    if (detailCourse?.schedules && detailCourse?.schedules) {
      detailCourse?.schedules.map((it: any, idx: any) => {
        arr.push({
          value: it?.index?.toString(),
          label: `${t("IDS_CLASS_SCHEDULE")} ${idx + 1}`,
        });
      });
      setListSchedule(arr);
    }
  }, [detailCourse]);

  return (
    <div className={`${noPaddingBottom ? "" : "pb-4 lg:pb-5"} pt-4 lg:pt-5`}>
      <TitleComponent isCollapse={isCollapse} title={`5. ${t("IDS_FEE")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col gap-4">
            {!isEmpty(detailCourse?.pricings) ? (
              detailCourse?.pricings.map((item: any, idx: number) => {
                return (
                  <CollapseCompoment
                    title={`${t("IDS_PACKAGE")} ${idx + 1}`}
                    key={idx}
                  >
                    <div className="px-3 pt-3 pb-4 lg:px-6 lg:pt-3 lg:pb-6">
                      <div className="flex flex-col gap-4 lg:gap-5">
                        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                          <div className="flex-1">
                            <CustomSelectComponent
                              label={t("IDS_SCHEDULED_CLASSES")}
                              listOption={listSchedule || []}
                              attribute={"scheduleIndex"}
                              dataAttribute={item?.scheduleIndex?.toString()}
                              data={detailCourse}
                              setValidate={() => { }}
                              validate={null}
                              placeholder={t("IDS_SELECT_SCHEDULED_CLASSES")}
                              hiddenSearch
                              onSelect={(item: any) => { }}
                              disabled={true}
                            />
                          </div>
                          <div className="flex-1">
                            <CustomInputNumberComponent
                              label={t("IDS_LESSONS_COUNT")}
                              attribute={"totalLessons"}
                              dataAttribute={item.totalLessons}
                              data={detailCourse}
                              setValidate={() => { }}
                              validate={null}
                              placeholder={"0"}
                              suffix={
                                <div className="text-14-20 font-inter-700 text-black">
                                  {t("IDS_SESSIONS_SHORT")}
                                </div>
                              }
                              indexInput={idx}
                              onChangeCallback={() => { }}
                              multiValidate
                              maxLength={12}
                              disabled={true}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                          <div className="flex-1">
                            <CustomInputNumberRangeComponent
                              label={t("IDS_STUDENTS_COUNT")}
                              attribute={"maxClassSize"}
                              secondAttribute={"minClassSize"}
                              dataAttribute={item.maxClassSize}
                              secondDataAttribute={item.minClassSize}
                              data={detailCourse}
                              setValidate={() => { }}
                              validate={null}
                              placeholder={"Ví dụ: 5, 5-7"}
                              suffix={
                                <div className="text-14-20 font-inter-700 text-black">
                                  {t("IDS_STUDENTS")}
                                </div>
                              }
                              indexInput={idx}
                              onChangeCallback={() => { }}
                              disabled={true}
                            />
                          </div>
                          <div className="flex-1">
                            <CustomInputNumberComponent
                              label={t("IDS_FEE")}
                              attribute={"totalPrice"}
                              dataAttribute={item.totalPrice}
                              data={detailCourse}
                              setValidate={() => { }}
                              validate={null}
                              placeholder={"0"}
                              suffix={
                                <div className="text-14-20 font-inter-700 text-black">
                                  VND
                                </div>
                              }
                              indexInput={idx}
                              onChangeCallback={() => { }}
                              multiValidate
                              maxLength={12}
                              disabled={true}
                            />
                          </div>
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
