import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import CustomInputTextComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputTextComponent";
import CustomMultiSelect from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomMultiSelectComponent";
import CustomSelectComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSelectComponent";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import Line from "@mfc/assests/icons/Line.svg";
import Image from "next/image";
import { MyCoursesDetail } from "@mfc/helpers/interfaces/myTeacherCourses";
import React, { useEffect, useState } from "react";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { useRouter } from "next/router";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { useTranslations } from "next-intl";

interface Props {
  dataUser: MyCoursesDetail | null;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listCategories: Array<any>;
  listLanguage: Array<any>;
  listLevel: Array<any>;
  setDataDuration: Function;
  dataDuration: any;
  validateAge: any;
  setValidateAge: Function;
}

const AddInfomationComponent = (props: Props) => {
  const t = useTranslations();
  const {
    setDataDuration,
    dataDuration,
    dataUser,
    setDataUser,
    setValidate,
    validate,
    listLanguage,
    listCategories,
    listLevel,
    validateAge,
    setValidateAge,
  } = props;

  const [listSubCategories, setListSubCategories] = useState<Array<any>>([]);
  const router = useRouter();

  const onChangeListSubCategories = async (value: any) => {
    let arrFilter: Array<any> = [
      ...((listCategories || []).filter((itF) => itF.value == value) || []),
    ];
    let newList: Array<any> = [];
    (arrFilter || []).map((it) => {
      newList = [...newList, ...(it.subCategories || [])];
    });

    setListSubCategories([...convertSelectData(newList, "id", "name")]);
    setDataUser((prev: any) => {
      prev["subCategories"] = [];
      return { ...prev };
    });
  };

  useEffect(() => {
    let arrFilter: Array<any> = [
      ...((listCategories || []).filter(
        (itF) => itF.value == dataUser?.categoryIds
      ) || []),
    ];
    let newList: Array<any> = [];
    (arrFilter || []).map((it) => {
      newList = [...newList, ...(it.subCategories || [])];
    });

    setListSubCategories([...convertSelectData(newList, "id", "name")]);
  }, [dataUser?.categoryIds]);

  useEffect(() => {
    validateAge["checkAge"] = {
      isError: !!(
        dataUser?.minAge &&
        dataUser?.maxAge &&
        dataUser?.minAge >= dataUser?.maxAge
      ),
      message:
        dataUser?.minAge &&
          dataUser?.maxAge &&
          dataUser?.minAge >= dataUser?.maxAge
          ? t('IDS_PLEASE_ENTER_MAX_AGE')
          : false,
      checkRules: !!(
        dataUser?.minAge &&
        dataUser?.maxAge &&
        dataUser?.minAge >= dataUser?.maxAge
      ),
    };
    setValidateAge({
      ...validateAge,
    });
  }, [dataUser?.minAge, dataUser?.maxAge]);

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed">
      <TitleComponent title={`1. ${t("IDS_GENERAL_INFO")}`} open>
        <div className="flex flex-col gap-4 md:gap-5">
          <div>
            <CustomInputTextComponent
              label={t("IDS_TITLE")}
              attribute={"name"}
              dataAttribute={dataUser?.name || ""}
              setData={setDataUser}
              data={dataUser}
              setValidate={setValidate}
              validate={validate}
              placeholder={t("IDS_ENTER_TITLE_PLACEHOLDER")}
              isRequired
              hiddenMsgError
              maxLength={60}
            />
            <p className="text-12-16 md:text-14-20 font-inter-300 italic pt-2 text-neutral-45">
              {t("IDS_MAX_60_CHARACTERS")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1">
              <CustomSelectComponent
                label={t("IDS_SUBJECT_CAP")}
                listOption={listCategories}
                attribute={"categoryIds"}
                dataAttribute={dataUser?.categoryIds}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_SUBJECT")}
                hiddenSearch
                isRequired
                onSelect={(item: any) => onChangeListSubCategories(item)}
              />
            </div>
            <div className="flex-1">
              <CustomMultiSelect
                label={t("IDS_TOPIC_CAP")}
                listOption={listSubCategories}
                attribute={"subCategories"}
                dataAttribute={dataUser?.subCategories}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_TOPIC")}
                isRequired
                disabled={!dataUser?.categoryIds}
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1">
              <CustomSelectComponent
                label={t("IDS_LEVEL")}
                listOption={listLevel}
                attribute={"level"}
                dataAttribute={dataUser?.level}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_LEVEL")}
                hiddenSearch
              />
            </div>
            <div className="flex-1">
              <CustomMultiSelect
                label={t("IDS_LANGUAGE")}
                listOption={listLanguage}
                attribute={"languages"}
                dataAttribute={dataUser?.languages}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_LANGUAGE")}
                isRequired
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1">
              <CustomInputNumberComponent
                label={t("IDS_CLASS_DURATION")}
                attribute={"durationPerLessonInMinute"}
                dataAttribute={dataDuration?.durationPerLessonInMinute}
                setData={setDataDuration}
                data={dataDuration}
                setValidate={setValidate}
                validate={validate}
                placeholder={"0"}
                isRequired
                maxLength={3}
                rules={[
                  {
                    pattern: /^2[5-9]|[3-9][0-9]|[1-9][0-9]{2,}$/,
                    message: t("IDS_MINIMUM_25_MINUTES"),
                  },
                ]}
                suffix={
                  <div className="text-14-20 font-inter-700 text-black">
                    {t("IDS_MINUTES")}
                  </div>
                }
              />
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex-1 flex">
                <div className="w-[45%]">
                  <CustomInputNumberComponent
                    label={t("IDS_AV_AGE")}
                    attribute={"minAge"}
                    dataAttribute={dataUser?.minAge}
                    setData={setDataUser}
                    data={dataUser}
                    setValidate={setValidate}
                    validate={validate}
                    placeholder={t('IDS_FROM')}
                    maxLength={3}
                    isRequired={false}
                    suffix={
                      <div className="text-14-20 font-inter-700 text-black">
                        {t("IDS_AGE")}
                      </div>
                    }
                    rules={[
                      {
                        pattern: /^(0*[1-9]\d*|null)?$/,
                        message: t("IDS_MINIMUM_AGE_1"),
                      },
                    ]}
                  />
                </div>
                <div className="w-[10%] flex flex-col">
                  <div>
                    <div className="flex flex-1 justify-center items-center pt-10 lg:pt-11">
                      <Image src={Line.src} alt={""} height={16} width={16} />
                    </div>
                  </div>
                </div>
                <div className="w-[45%]">
                  <CustomInputNumberComponent
                    label={t("IDS_AV_AGE")}
                    attribute={"maxAge"}
                    dataAttribute={dataUser?.maxAge}
                    setData={setDataUser}
                    data={dataUser}
                    setValidate={setValidate}
                    validate={validate}
                    placeholder={t("IDS_TO_CAP")}
                    maxLength={3}
                    isRequired={false}
                    suffix={
                      <div className="text-14-20 font-inter-700 text-black">
                        {t("IDS_AGE")}
                      </div>
                    }
                    rules={[
                      {
                        pattern: /^(0*[1-9]\d*|null)?$/,
                        message: t("IDS_MINIMUM_AGE_1"),
                      },
                    ]}
                  />
                </div>
              </div>
              <MessageError
                isError={validateAge["checkAge"]?.isError || false}
                message={validateAge["checkAge"]?.message || ""}
              />
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default AddInfomationComponent;
