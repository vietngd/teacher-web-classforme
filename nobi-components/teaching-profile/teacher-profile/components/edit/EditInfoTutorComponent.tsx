import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";
import {
  getDistrictsInfo,
  getProvincesInfo,
  getWardsInfo,
} from "@mfc/helpers/api/teacher";
import {
  TEACHER_SESSION_DURATIONS,
  TEACHING_TYPE_CONSTANT,
} from "@mfc/helpers/constants/constants";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { useGetGeneralGeoData } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetGeneralGeoData";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import CustomInputNumberComponent from "../CustomInputNumberComponent";
import CustomSelectComponent from "../CustomSelectComponent";
import TitleComponent from "../TitleComponent";
import { useTranslations } from "next-intl";

const CustomEditor = dynamic(
  () => import("@mfc/nobi-components/common/custom-editor"),
  {
    ssr: false,
  }
);

interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listProvince: Array<any>;
  detailProfile: any;
}

const EditInfoTutorComponent = (props: Props) => {
  const t = useTranslations();
  const { dataUser, setDataUser, setValidate, validate, detailProfile } = props;
  const [listDistrict, setListDistrict] = useState<Array<any>>([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);
  const [listWard, setListWard] = useState<Array<any>>([]);
  const [requestGetGeneralGeoData] = useGetGeneralGeoData();

  const getProvinceList = async () => {
    try {
      const response = await getProvincesInfo();
      if (response?.data?.data)
        setListProvince(
          convertSelectData(response?.data?.data?.items || [], "code", "name")
        );
    } catch (error: any) {
      console.log(error);
    }
  };

  const getDistrictList = async (id: string) => {
    try {
      const response = await getDistrictsInfo({
        provinceCode: id,
      });
      if (response?.data?.data)
        setListDistrict(
          convertSelectData(response?.data?.data?.items || [], "code", "name")
        );
    } catch (error: any) {
      console.log(error);
    }
  };

  const getWardList = async (id: string) => {
    try {
      const response = await getWardsInfo({
        districtCode: id,
      });
      if (response?.data?.data)
        setListWard(
          convertSelectData(response?.data?.data?.items || [], "code", "name")
        );
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProvinceList();
    if (detailProfile.provinceCode) {
      getDistrictList(detailProfile.provinceCode);
    }
    if (detailProfile.districtCode) {
      getWardList(detailProfile.districtCode);
    }
  }, [detailProfile]);

  const onChangeGeo = async (params: any, type = "province") => {
    if (type == "province") {
      getDistrictList(params.provinceCode);
    }
    if (type == "district") {
      getWardList(params.districtCode);
    }

    if (type === "province") {
      setDataUser((prev: any) => {
        prev["districtCode"] = null;
        prev["wardCode"] = null;
        return { ...prev };
      });
    } else {
      setDataUser((prev: any) => {
        prev["wardCode"] = null;
        return { ...prev };
      });
    }
  };

  const calculatorSessionDuration = (type: string) => {
    return dataUser["sessionDurations"]?.some((it: any) => it == type);
  };

  const onChangeSessionDuration = (val: string, multiply: number) => {
    setDataUser((prev: any) => {
      let arr = [...(prev["sessionDurations"] || [])];
      let findIdx = arr.findIndex((it: any) => it === val);
      if (findIdx >= 0) {
        arr.splice(findIdx, 1);
      } else {
        arr = [...arr, val];
      }

      prev["sessionDurations"] = arr;
      return { ...prev };
    });
  };

  return (
    <div
      className={`py-4 lg:py-5 ${
        dataUser["isTutor"]
          ? " border-b border-gray-1D"
          : "lg:pb-0"
      }`}
    >
      <TitleComponent
        subTitle={`${t("IDS_REGISTER_AS_TUTOR_DESCRIPTION")}`}
        title={`3. ${t("IDS_REGISTER_AS_TUTOR_2")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div>
            <CustomCheckbox
              label={
                <div className="text-14-20 lg:text-16-24 font-inter-500 text-black flex item-center lg:mt-0 mt-0.5">
                  {t("IDS_REGISTER_AS_TUTOR")}
                </div>
              }
              onClickCheckBox={(el: any) => {
                setDataUser((prev: any) => {
                  prev["isTutor"] = !prev["isTutor"];
                  return { ...prev };
                });
              }}
              checkbox={dataUser["isTutor"] ? true : false}
            />
          </div>

          {dataUser["isTutor"] && (
            <div>
              <div className="rounded-[4px] p-2 flex items-start gap-2 bg-blue-100 mb-4 lg:mb-5">
                <Image
                  src={IcInfo.src}
                  alt=""
                  width={20}
                  height={20}
                  className="w-[20px] h-[20px]"
                />
                <p className="font-inter-500 text-14-20 text-back">
                  {t("IDS_TUTOR_REGISTRATION_NOTE")}
                </p>
              </div>
              <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
                {t("IDS_TEACHING_METHOD")}
                <span className="ml-1 text-sec-7">*</span>
              </div>
              <div className="flex gap-4">
                <CustomCheckbox
                  label={
                    <div className="lg:min-w-[248px] text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                      {t(TEACHING_TYPE_CONSTANT.ONLINE.label)}
                    </div>
                  }
                  onClickCheckBox={(el: any) => {
                    setDataUser((prev: any) => {
                      prev["teachingTypeOnl"] = dataUser["teachingTypeOnl"]
                        ? null
                        : TEACHING_TYPE_CONSTANT.ONLINE.value;
                      return { ...prev };
                    });
                  }}
                  checkbox={
                    dataUser["teachingTypeOnl"] ===
                    TEACHING_TYPE_CONSTANT.ONLINE.value
                  }
                />
                <CustomCheckbox
                  label={
                    <div className="text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                      {t(TEACHING_TYPE_CONSTANT.OFFLINE.label)}
                    </div>
                  }
                  onClickCheckBox={(el: any) => {
                    if (dataUser["teachingTypeOff"]) {
                      setDataUser((prev: any) => {
                        prev["teachingTypeOff"] = null;
                        prev["districtCode"] = null;
                        prev["provinceCode"] = null;
                        prev["wardCode"] = null;
                        return { ...prev };
                      });
                    } else {
                      setDataUser((prev: any) => {
                        prev["teachingTypeOff"] =
                          TEACHING_TYPE_CONSTANT.OFFLINE.value;
                        return { ...prev };
                      });
                    }
                  }}
                  checkbox={
                    dataUser["teachingTypeOff"] ===
                    TEACHING_TYPE_CONSTANT.OFFLINE.value
                  }
                />
              </div>
            </div>
          )}

          {dataUser["isTutor"] &&
            dataUser["teachingTypeOff"] ===
              TEACHING_TYPE_CONSTANT.OFFLINE.value && (
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
                  {t("IDS_TEACHING_AREA")}
                </div>
                <div className="flex flex-col gap-4 lg:flex-row">
                  <div className="flex-1">
                    <CustomSelectComponent
                      label={t("IDS_CITY_PROVINCE")}
                      listOption={listProvince}
                      attribute={"provinceCode"}
                      dataAttribute={dataUser["provinceCode"]}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_SELECT_CITY_PROVINCE")}
                      isRequired
                      onSelect={(id: number) => {
                        onChangeGeo({ provinceCode: id }, "province");
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <CustomSelectComponent
                      label={t("IDS_DISTRICT")}
                      listOption={listDistrict}
                      attribute={"districtCode"}
                      dataAttribute={dataUser["districtCode"]}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_SELECT_DISTRICT")}
                      isRequired
                      disabled={!dataUser["provinceCode"]}
                      onSelect={(id: number) => {
                        onChangeGeo({ districtCode: id }, "district");
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <CustomSelectComponent
                      label={t("IDS_COMMUNE")}
                      listOption={listWard}
                      attribute={"wardCode"}
                      dataAttribute={dataUser["wardCode"]}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_SELECT_COMMUNE")}
                      isRequired
                      disabled={
                        !dataUser["districtCode"] || !dataUser["provinceCode"]
                      }
                    />
                  </div>
                </div>
              </div>
            )}

          {dataUser["isTutor"] && (
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-700 pb-4">
                {t("IDS_INCOME_INFO")}
              </div>
              <div className="flex flex-col gap-4 lg:flex-row">
                <div className="flex-1">
                  <CustomInputNumberComponent
                    label={t("IDS_INCOME_PER_LESSON")}
                    attribute={"incomePerLesson"}
                    dataAttribute={dataUser["incomePerLesson"]}
                    setData={setDataUser}
                    data={dataUser}
                    setValidate={setValidate}
                    validate={validate}
                    placeholder={"0"}
                    isRequired
                    hiddenMsgError
                    suffix={
                      <div className="text-14-20 lg:text-16-24 font-inter-700 text-black">
                        VND
                      </div>
                    }
                    onChangeValue={(val: any) => {
                      setDataUser((prev: any) => {
                        prev[TEACHER_SESSION_DURATIONS.FIRST_DURATION.value] =
                          val != null ? val * 0.5 : null;
                        prev[TEACHER_SESSION_DURATIONS.SECOND_DURATION.value] =
                          val != null ? val * 1 : null;
                        prev[TEACHER_SESSION_DURATIONS.THIRD_DURATION.value] =
                          val != null ? val * 2 : null;
                        prev[TEACHER_SESSION_DURATIONS.FOURTH_DURATION.value] =
                          val != null ? val * 3 : null;
                        prev[TEACHER_SESSION_DURATIONS.FIFTH_DURATION.value] =
                          val != null ? val * 1.5 : null;
                        prev["feePerLesson"] =
                          val != null
                            ? Math.round((Number(val) * 10) / 100)
                            : null;
                        prev["actualIncomePerLesson"] =
                          val != null
                            ? Math.round(Number(val) - (Number(val) * 10) / 100)
                            : null;
                        return { ...prev };
                      });
                    }}
                  />
                  <div className="pt-2 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_DISPLAY_FEE")}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex-1">
                    <CustomInputNumberComponent
                      label={t("IDS_SERVICE_FEE_10_PERCENT")}
                      attribute={"feePerLesson"}
                      dataAttribute={dataUser["feePerLesson"]}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      disabled
                      isNegativeNumber
                      placeholder={"-0"}
                      suffix={
                        <div className="lg:text-16-24 text-14-20  font-inter-700 text-gray-5c5c5c">
                          VND
                        </div>
                      }
                    />
                  </div>
                  <div className="pt-2 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_CLASS_FOR_ME_SERVICE_FEE_10_PERCENT")}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <CustomInputNumberComponent
                    label={t("IDS_ACTUAL_INCOME")}
                    attribute={"actualIncomePerLesson"}
                    dataAttribute={dataUser["actualIncomePerLesson"]}
                    setData={setDataUser}
                    data={dataUser}
                    setValidate={setValidate}
                    validate={validate}
                    placeholder={"0"}
                    // isRequired
                    hiddenMsgError
                    disabled
                    suffix={
                      <div className="lg:text-16-24 text-14-20 font-inter-700 text-black">
                        VND
                      </div>
                    }
                    onChangeValue={(val: any) => {
                      setDataUser((prev: any) => {
                        prev[TEACHER_SESSION_DURATIONS.FIRST_DURATION.value] =
                          val != null
                            ? Math.round(Number(val) / 0.9) * 0.5
                            : null;
                        prev[TEACHER_SESSION_DURATIONS.SECOND_DURATION.value] =
                          val != null
                            ? Math.round(Number(val) / 0.9) * 1
                            : null;
                        prev[TEACHER_SESSION_DURATIONS.THIRD_DURATION.value] =
                          val != null
                            ? Math.round(Number(val) / 0.9) * 2
                            : null;
                        prev[TEACHER_SESSION_DURATIONS.FOURTH_DURATION.value] =
                          val != null
                            ? Math.round(Number(val) / 0.9) * 3
                            : null;
                        prev[TEACHER_SESSION_DURATIONS.FIFTH_DURATION.value] =
                          val != null
                            ? Math.round(Number(val) / 0.9) * 1.5
                            : null;
                        prev["feePerLesson"] =
                          val != null
                            ? Math.round(((Number(val) / 0.9) * 10) / 100)
                            : null;
                        prev["incomePerLesson"] =
                          val != null ? Math.round(Number(val) / 0.9) : null;
                        return { ...prev };
                      });
                    }}
                  />
                  <div className="pt-2 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_NET_INCOME_AFTER_SERVICE_FEE")}
                  </div>
                </div>
              </div>
            </div>
          )}

          {dataUser["isTutor"] && (
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-4">
                {t("IDS_CLASS_DURATION_1")}{" "}
                <span className="ml-1 text-sec-7">*</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-x-6 lg:flex-row">
                {Object.entries(TEACHER_SESSION_DURATIONS).map(
                  ([key, duration]) => (
                    <div key={key} className="flex gap-3 items-center">
                      <CustomCheckbox
                        label={
                          <div className="whitespace-nowrap min-w-[68px] text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                            {duration.label} {t("IDS_MINUTES")}
                          </div>
                        }
                        onClickCheckBox={(el: any) =>
                          onChangeSessionDuration(key, duration.value / 60)
                        }
                        checkbox={dataUser["sessionDurations"]?.some(
                          (it: any) => it == key
                        )}
                      />
                      <div className="flex-1">
                        <CustomInputNumberComponent
                          attribute={duration.value.toString()}
                          dataAttribute={dataUser[duration.value]}
                          setData={setDataUser}
                          data={dataUser}
                          setValidate={setValidate}
                          validate={validate}
                          disabled
                          placeholder={"0"}
                          hiddenMsgError
                          suffix={
                            <div className="lg:text-16-24 text-14-20 font-inter-700 text-gray-5c5c5c">
                              VND
                            </div>
                          }
                        />
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </TitleComponent>
    </div>
  );
};

export default EditInfoTutorComponent;
