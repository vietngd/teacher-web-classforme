import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import CustomSelectComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSelectComponent";
import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import { MyCoursesDetail } from "@mfc/helpers/interfaces/myTeacherCourses";
import { useEffect, useState } from "react";
import CollapseCompoment from "../common/CollapseCompoment";
import CustomInputNumberRangeComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberRangeComponent";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";
interface Props {
  dataUser: MyCoursesDetail | null;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  setValidatePricing: Function;
  validatePricing: any;
  listSchedule: any;
  setListSchedule: Function;
  isEdit?: boolean;
}

const AddPricingsComponent = (props: Props) => {
  const {
    dataUser,
    setDataUser,
    setValidate,
    validate,
    listSchedule,
    setListSchedule,
    validatePricing,
    setValidatePricing,
    isEdit = false,
  } = props;
  const t = useTranslations();  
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

  const onAddPricing = (e: any) => {
    onValidateScheduleIndex();
    setDataUser((prev: any) => {
      prev["pricings"] = [
        ...prev["pricings"],
        {
          scheduleIndex: null,
          totalPrice: null,
          totalLessons: null,
          minClassSize: null,
          maxClassSize: null,
        },
      ];
      return { ...prev };
    });
  };

  const onChangePricing = (idx: number, value: any, attr: string) => {
    setDataUser((prev: any) => {
      prev["pricings"][idx][attr] = value;
      return { ...prev };
    });
    onValidateScheduleIndex();
  };

  const onDeletePricing = (idx: number) => {
    let preSelect: number;
    setDataUser((prev: any) => {
      preSelect = prev["pricings"][idx]["scheduleIndex"];
      prev["pricings"] = prev["pricings"].filter((e: any, index: any) => {
        return index != idx;
      });
      return { ...prev };
    });
    setListSchedule((prev: any) => {
      prev.map((it: any) => {
        if (it["value"] == preSelect) {
          it["canSelect"] = true;
        }
      });
      return [...prev];
    });

    validatePricing["totalPrice"][idx] = {
      isError: false,
      message: "",
      checkRules: true,
    };
    validatePricing["totalLessons"][idx] = {
      isError: false,
      message: "",
      checkRules: true,
    };
    validatePricing["scheduleIndex"][idx] = {
      isError: false,
      message: "",
      checkRules: true,
    };
    validatePricing["maxClassSize"][idx] = {
      isError: false,
      message: "",
      checkRules: true,
    };

    setValidatePricing({
      ...validatePricing,
    });
  };

  const onChangeSchedule = (idx: number, value: any) => {
    let preSelect: number;
    setDataUser((prev: any) => {
      preSelect = prev["pricings"][idx]["scheduleIndex"];
      prev["pricings"][idx]["scheduleIndex"] = value.toString();

      validatePricing["scheduleIndex"][idx] = {
        isError: false,
        message: "",
        checkRules: true,
      };
      setValidatePricing({
        ...validatePricing,
      });
      return { ...prev };
    });
    setListSchedule((prev: any) => {
      prev.map((it: any) => {
        if (it["value"] == preSelect) {
          it["canSelect"] = true;
        }
        if (it["value"] == value) {
          it["canSelect"] = false;
        }
      });
      return [...prev];
    });
    onValidateScheduleIndex();
  };

  const onChangeSizeClass = (
    idx: number,
    value1: number,
    value2: number,
    attr1: any,
    attr2: any
  ) => {
    setDataUser((prev: any) => {
      prev["pricings"][idx][attr1] = value1;
      prev["pricings"][idx][attr2] = value2;
      return { ...prev };
    });
    onValidateScheduleIndex();
  };

  useEffect(() => {
    if (isEdit) return;
    setDataUser((prev: any) => {
      prev["pricings"] = [
        {
          scheduleIndex: null,
          totalPrice: null,
          totalLessons: null,
          minClassSize: null,
          maxClassSize: null,
        },
      ];
      return { ...prev };
    });
  }, []);

  useEffect(() => {
    (dataUser?.pricings || []).map((item: any, idx: any) => {
      // if (
      //   (item.minClassSize != null &&
      //     item.maxClassSize != null &&
      //     item.minClassSize >= item.maxClassSize)
      //   || (item.minClassSize == 0 && item.maxClassSize != 0)
      // ) {
      //   validatePricing["maxClassSize"][idx] = {
      //     isError: true,
      //     message: "Số lượng học viên không đúng định dạng",
      //     checkRules: true,
      //   };
      // }
      // else {
      //   validatePricing["maxClassSize"][idx] = {
      //     isError: false,
      //     message: "",
      //     checkRules: true,
      //   };
      // }
      if (item.totalPrice != null && item.totalPrice < 1000) {
        validatePricing["totalPrice"][idx] = {
          isError: true,
          message: t("IDS_MINIMUM_FEE_1000_VND"),
          checkRules: true,
        };
      } else {
        validatePricing["totalPrice"][idx] = {
          isError: false,
          message: "",
          checkRules: true,
        };
      }
      if (item.totalLessons == 0) {
        validatePricing["totalLessons"][idx] = {
          isError: true,
          message: t("IDS_MINIMUM_1_LESSON"),
          checkRules: true,
        };
      } else {
        validatePricing["totalLessons"][idx] = {
          isError: false,
          message: "",
          checkRules: true,
        };
      }
      setValidatePricing({
        ...validatePricing,
      });
    });
  }, [dataUser]);

  return (
    <div className="pt-4 md:pt-5 pb-5 md:pb-6">
      <TitleComponent title={`5. ${t("IDS_FEE")}`}>
        <div className="flex flex-col gap-3 md:gap-4">
          {dataUser?.pricings && dataUser.pricings.length
            ? dataUser?.pricings.map((item: any, idx: number) => {
                return (
                  <CollapseCompoment
                    title={`${t("IDS_PACKAGE")} ${idx + 1}`}
                    onDeleteCallback={() => onDeletePricing(idx)}
                    key={idx}
                  >
                    <div className="px-3 pt-3 pb-4 md:px-6 md:pt-3 md:pb-6">
                      <div className="flex flex-col gap-4 md:gap-5">
                        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                          <div className="flex-1">
                            <CustomSelectComponent
                              label={t("IDS_SCHEDULED_CLASSES")}
                              listOption={listSchedule}
                              attribute={"scheduleIndex"}
                              dataAttribute={item.scheduleIndex}
                              data={dataUser}
                              setValidate={setValidate}
                              validate={validatePricing}
                              placeholder={t("IDS_SELECT_SCHEDULED_CLASSES")}
                              hiddenSearch
                              onSelect={(item: any) =>
                                onChangeSchedule(idx, item)
                              }
                              isRequired
                              indexItem={idx}
                              multiValidate
                            />
                          </div>
                          <div className="flex-1">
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
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                          <div className="flex-1">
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
                          </div>
                          <div className="flex-1">
                            <CustomInputNumberComponent
                              label={t("IDS_FEE")}
                              attribute={"totalPrice"}
                              dataAttribute={item.totalPrice}
                              data={dataUser}
                              setValidate={setValidate}
                              validate={validatePricing}
                              placeholder={"0"}
                              suffix={
                                <div className="text-14-20 font-inter-700 text-black">
                                  VND
                                </div>
                              }
                              isRequired
                              indexInput={idx}
                              onChangeCallback={onChangePricing}
                              multiValidate
                              maxLength={12}
                            />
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
            onClick={onAddPricing}
          >
            <p>+</p>
            <p className="underline" style={{ textUnderlineOffset: "2px" }}>
              {t("IDS_ADD_PACKAGE")}
            </p>
          </button>
        </div>
      </TitleComponent>
    </div>
  );
};

export default AddPricingsComponent;
