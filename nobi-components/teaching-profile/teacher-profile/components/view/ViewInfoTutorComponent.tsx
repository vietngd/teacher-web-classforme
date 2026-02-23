import {
  TEACHER_SESSION_DURATIONS,
  TEACHING_TYPE_CONSTANT,
} from "@mfc/helpers/constants/constants";
import TitleComponent from "../TitleComponent";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import CustomSelectComponent from "../CustomSelectComponent";
import { useGetGeneralGeoData } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetGeneralGeoData";
import { useEffect, useState } from "react";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import CustomInputNumberComponent from "../CustomInputNumberComponent";
import parse from "html-react-parser";
import {
  getDistrictsInfo,
  getProvincesInfo,
  getWardsInfo,
} from "@mfc/helpers/api/teacher";
import { useTranslations } from "next-intl";
interface Props {
  detailProfile: any;
  listProvince: Array<any>;
}

const ViewInfoTutorComponent = (props: Props) => {
  const t = useTranslations();
  const { detailProfile } = props;
  const [requestGetGeneralGeoData] = useGetGeneralGeoData();
  const [listDistrict, setListDistrict] = useState<Array<any>>([]);
  const [listWard, setListWard] = useState<Array<any>>([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);

  const getProvinceList = async () => {
    try {
      const response = await getProvincesInfo();
      if (response?.data?.data)
        setListProvince(
          convertSelectData(response?.data?.data?.items || [], "code", "name")
        );
    } catch (error: any) {
      console.log(error);
      console.log(error);
    } finally {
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
    } finally {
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
    } finally {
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

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D">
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
              onClickCheckBox={(el: any) => {}}
              checkbox={detailProfile.isTutor || false}
              disable
            />
          </div>
          {detailProfile["isTutor"] && (
            <>
              {/* <TitleComponent title="">
                <div className="flex flex-col gap-4 lg:gap-5">
                  <div>
                    <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
                      Thông tin gia sư
                    </div>
                    <div className="border-2 p-4 border-disabled text-gray-5c5c5c rounded no-tailwindcss-base">
                      {detailProfile?.tutorInfo?.tutorDescription
                        ? parse(`${detailProfile?.tutorInfo?.tutorDescription}`)
                        : "-"}
                    </div>
                  </div>
                </div>
              </TitleComponent> */}
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
                  {t("IDS_TEACHING_METHOD")}
                </div>
                <div className="flex gap-4">
                  <CustomCheckbox
                    label={
                      <div className="lg:min-w-[248px] text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                        {t(TEACHING_TYPE_CONSTANT.ONLINE.label)}
                      </div>
                    }
                    onClickCheckBox={(el: any) => {}}
                    disable
                    checkbox={
                      detailProfile["teachingTypeOnl"] ===
                      TEACHING_TYPE_CONSTANT.ONLINE.value
                    }
                  />
                  <CustomCheckbox
                    label={
                      <div className="text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                        {t(TEACHING_TYPE_CONSTANT.OFFLINE.label)}
                      </div>
                    }
                    onClickCheckBox={(el: any) => {}}
                    disable
                    checkbox={
                      detailProfile["teachingTypeOff"] ===
                      TEACHING_TYPE_CONSTANT.OFFLINE.value
                    }
                  />
                </div>
              </div>
            </>
          )}

          {detailProfile["isTutor"] &&
            detailProfile["teachingTypeOff"] ===
              TEACHING_TYPE_CONSTANT.OFFLINE.value && (
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
                  {t("IDS_TEACHING_AREA")}
                </div>
                <div className="flex flex-col gap-4 lg:flex-row">
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="text-14-20 lg:text-16-24 font-inter-500">
                      {t("IDS_CITY_PROVINCE")}
                    </div>
                    <div className="text-14-20 lg:text-16-24 font-inter-400 text-gray-5c5c5c">
                      {
                        (listProvince || []).filter(
                          (it) => it.value == detailProfile["provinceCode"]
                        )[0]?.label
                      }
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-2">
                    <div className="text-14-20 lg:text-16-24 font-inter-500">
                      {t("IDS_DISTRICT")}
                    </div>
                    <div className="text-14-20 lg:text-16-24 font-inter-400 text-gray-5c5c5c">
                      {
                        (listDistrict || []).filter(
                          (it) => it.value == detailProfile["districtCode"]
                        )[0]?.label
                      }
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="text-14-20 lg:text-16-24 font-inter-500">
                      {t("IDS_COMMUNE")}
                    </div>
                    <div className="text-14-20 lg:text-16-24 font-inter-400 text-gray-5c5c5c">
                      {
                        (listWard || []).filter(
                          (it) => it.value == detailProfile["wardCode"]
                        )[0]?.label
                      }
                    </div>
                  </div>
                </div>
              </div>
            )}
          {detailProfile["isTutor"] && (
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-700 pb-4">
                {t("IDS_INCOME_INFO")}{" "}
              </div>
              <div className="flex flex-col gap-6 lg:flex-row">
                <div className="flex-1">
                  <CustomInputNumberComponent
                    label={t("IDS_INCOME_PER_LESSON")}
                    attribute={"incomePerLesson"}
                    dataAttribute={detailProfile["incomePerLesson"]}
                    setData={() => {}}
                    data={{}}
                    setValidate={() => {}}
                    validate={{}}
                    placeholder={""}
                    hiddenMsgError
                    disabled
                    suffix={
                      <div className="lg:text-16-24 text-14-20 font-inter-700 text-gray-5c5c5c">
                        VND
                      </div>
                    }
                    onChangeValue={(val: any) => {}}
                  />
                  <div className="pt-4 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_DISPLAY_FEE")}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex-1">
                    <CustomInputNumberComponent
                      label={t("IDS_SERVICE_FEE_10_PERCENT")}
                      attribute={"feePerLesson"}
                      dataAttribute={detailProfile["feePerLesson"]}
                      setData={() => {}}
                      data={{}}
                      setValidate={() => {}}
                      validate={{}}
                      placeholder={""}
                      disabled
                      isNegativeNumber
                      suffix={
                        <div className="lg:text-16-24 text-14-20 font-inter-700 text-gray-5c5c5c">
                          VND
                        </div>
                      }
                    />
                  </div>
                  <div className="pt-4 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_CLASS_FOR_ME_SERVICE_FEE_10_PERCENT")}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <CustomInputNumberComponent
                    label={t("IDS_ACTUAL_INCOME")}
                    attribute={"actualIncomePerLesson"}
                    dataAttribute={detailProfile["actualIncomePerLesson"]}
                    setData={() => {}}
                    data={{}}
                    setValidate={() => {}}
                    validate={{}}
                    placeholder={""}
                    hiddenMsgError
                    disabled
                    suffix={
                      <div className="lg:text-16-24 text-14-20 font-inter-700 text-gray-5c5c5c">
                        VND
                      </div>
                    }
                    onChangeValue={(val: any) => {}}
                  />
                  <div className="pt-4 text-14-20 text-gray-5c5c5c font-inter-400 italic">
                    {t("IDS_NET_INCOME_AFTER_SERVICE_FEE")}
                  </div>
                </div>
              </div>
            </div>
          )}
          {detailProfile["isTutor"] && (
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-4">
                {t("IDS_CLASS_DURATION_1")}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-x-6 lg:flex-row">
                {Object.entries(TEACHER_SESSION_DURATIONS).map(
                  ([key, duration]) => (
                    <div key={key} className="flex gap-3 items-center">
                      <CustomCheckbox
                        label={
                          <div className="whitespace-nowrap min-w-[60px] text-14-20 lg:text-16-24 font-inter-400 text-black flex item-center lg:mt-0 mt-0.5">
                            {duration.label} {t("IDS_MINUTES")}
                          </div>
                        }
                        onClickCheckBox={(el: any) => {}}
                        disable
                        checkbox={detailProfile["sessionDurations"]?.some(
                          (it: any) => it == key
                        )}
                      />
                      <div className="flex-1">
                        <CustomInputNumberComponent
                          attribute={duration.value.toString()}
                          dataAttribute={detailProfile[duration.value]}
                          setData={() => {}}
                          data={{}}
                          setValidate={() => {}}
                          validate={{}}
                          disabled
                          placeholder={""}
                          hiddenMsgError
                          suffix={
                            <div className="text-14-20 lg:text-16-24 font-inter-700 text-gray-5c5c5c">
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

export default ViewInfoTutorComponent;
