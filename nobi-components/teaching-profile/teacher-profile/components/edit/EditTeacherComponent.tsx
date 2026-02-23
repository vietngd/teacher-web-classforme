import TrashRed from "@mfc/assests/icons/TrashRed.svg";
import { isEmpty } from "@mfc/helpers/utils/common";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import CustomInputTextComponent from "../CustomInputTextComponent";
import CustomMultiSelect from "../CustomMultiSelectComponent";
import CustomSelectComponent from "../CustomSelectComponent";
import TitleComponent from "../TitleComponent";
import CustomInputTextareaComponent from "../CustomInputTextareaComponent";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import BasicInput from "@mfc/components/common/v3/BasicInput";

interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listFile: Array<any>;
  setListFile: Function;
  listCategories: Array<any>;
  listLanguage: Array<any>;
  listCurrentWorks: Array<any>;
  listTeachingLevels: Array<any>;
  detailProfile: any;
}
const CustomEditor = dynamic(() => import("../../../../common/custom-editor"), {
  ssr: false,
});
const EditTeacherComponent = (props: Props) => {
  const t = useTranslations();
  const {
    dataUser,
    setDataUser,
    setValidate,
    validate,
    listCategories,
    detailProfile,
    listLanguage,
    listTeachingLevels,
  } = props;
  const [listSubCategories, setListSubCategories] = useState<Array<any>>([]);

  const renderItem = () => {
    const categoriesKeys = Object.keys(dataUser)?.filter((key: string) =>
      key.includes("categories_")
    );
    const categoriesActivedKeys = categoriesKeys?.filter(
      (key: string) => dataUser[key] !== undefined
    );
    const totalActive = categoriesActivedKeys.length || 0;
    const totalItem = categoriesKeys.length || 0;
    return (
      <div className="flex flex-col gap-2 lg:gap-3">
        {!isEmpty(categoriesKeys) &&
          categoriesKeys.map((el: any, idx: number) => {
            let categoriesSelectedOptions = [...listCategories].filter(
              (v) => !isEmpty(dataUser[el]) && v.id === dataUser[el]
            )?.[0];

            let listCategoriesOptions = [...listCategories];
            if (categoriesSelectedOptions) {
              listCategoriesOptions = [
                categoriesSelectedOptions,
                ...listCategories.filter(
                  (item) => item.id !== categoriesSelectedOptions.id
                ),
              ];
            }

            const subCategoriesOptions = [
              ...convertSelectData(
                listCategories.find((v: any) => v?.id === dataUser[el])
                  ?.subCategories || [],
                "id",
                "name"
              ),
            ];
            if (dataUser[`categories_${idx}`] == undefined)
              return <Fragment key={idx}></Fragment>;
            return (
              <div
                className="flex flex-col lg:flex-row items-start gap-2 lg:gap-6"
                key={idx}
              >
                <div className="flex-1 w-full">
                  <CustomSelectComponent
                    label={t("IDS_SUBJECT_CAP")}
                    labelErr={t("IDS_SUBJECT_CAP")}
                    listOption={listCategoriesOptions}
                    attribute={`categories_${idx}`}
                    dataAttribute={dataUser[`categories_${idx}`]}
                    setData={setDataUser}
                    data={dataUser}
                    setValidate={setValidate}
                    validate={validate}
                    isRequired
                    placeholder={t("IDS_SELECT_SUBJECT")}
                    onSelect={(cateId: any) => {
                      // onChangeListSubCategories(list)
                      setDataUser((prev: any) => {
                        prev.categories = [...prev.categories, cateId];
                        prev[`categories_${idx}`] = cateId;
                        prev[`subCategories_${idx}`] = [];
                        return { ...prev };
                      });
                    }}
                    hiddenSearch
                  />
                </div>
                <div className="flex-1 flex lg:items-center flex-col lg:flex-row gap-2 lg:gap-3 w-full">
                  <div className="flex-1 w-full">
                    <CustomMultiSelect
                      label={t("IDS_TOPIC_CAP")}
                      labelErr={t("IDS_TOPIC_CAP")}
                      listOption={subCategoriesOptions}
                      attribute={`subCategories_${idx}`}
                      dataAttribute={dataUser[`subCategories_${idx}`]}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_SELECT_TOPIC")}
                      isRequired
                      disabled={isEmpty(subCategoriesOptions)}
                    />
                  </div>
                  {totalActive > 1 && (
                    <div
                      className="cursor-pointer flex items-center gap-1 min-w-[54px]"
                      onClick={() => {
                        setDataUser((prev: any) => {
                          let newData = {
                            ...prev,
                            [`categories_${idx}`]: undefined,
                            [`subCategories_${idx}`]: undefined,
                          };
                          if (!isEmpty(categoriesSelectedOptions))
                            newData.categories = dataUser.categories.filter(
                              (v: number) => v !== categoriesSelectedOptions?.id
                            );
                          return newData;
                        });
                      }}
                    >
                      <Image src={TrashRed.src} width={20} height={20} alt="" />
                      <p className="text-16-24 font-inter-500 text-red-error underline">
                        {t("IDS_DELETE")}
                      </p>
                      {/* <Image src={IcClose.src} alt="" width={16} height={16} /> */}
                    </div>
                  )}
                </div>
                <div className="block lg:hidden w-full h-[1px] bg-[#F5F5F5]" />
              </div>
            );
          })}
        <div className="flex items-start">
          <button
            className={clsx(
              "flex gap-1 text-14-20 font-inter-500 text-secondaryV3",
              totalActive >= 10 && "opacity-60 cursor-not-allowed"
            )}
            onClick={() => {
              setDataUser((prev: any) => {
                return {
                  ...prev,
                  [`categories_${totalItem}`]: "",
                  [`subCategories_${totalItem}`]: [],
                };
              });
            }}
            disabled={totalActive >= 10}
          >
            <p>+</p>
            <p className="underline" style={{ textUnderlineOffset: "2px" }}>
              {t("IDS_ADD_SUBJECT")}
            </p>
          </button>
        </div>
      </div>
    );
  };
  const renderItem2 = () => {
    const otherCategories = dataUser.otherCategories || [];
    const totalActive = otherCategories.length;

    return (
      <div className="flex flex-col gap-2 lg:gap-3">
        {otherCategories.map((item: any, idx: number) => (
          <div
            className="flex flex-col lg:flex-row items-start gap-2 lg:gap-6"
            key={idx}
          >
            <div className="flex-1 w-full">
              <BasicInput
                label={t("IDS_SUBJECT_CAP")}
                isRequired
                placeholder={t("IDS_ENTER_SUBJECT")}
                maxLength={100}
                value={item.subject || ""}
                onChange={(e: any) => {
                  setDataUser((prev: any) => {
                    const newOtherCategories = [...prev.otherCategories];
                    newOtherCategories[idx] = {
                      ...newOtherCategories[idx],
                      subject: e.target.value,
                    };
                    return {
                      ...prev,
                      otherCategories: newOtherCategories,
                    };
                  });
                }}
              />
            </div>
            <div className="flex-1 flex lg:items-center flex-col lg:flex-row gap-2 lg:gap-3 w-full">
              <div className="flex-1 w-full">
                <BasicInput
                  label={t("IDS_TOPIC_CAP")}
                  isRequired
                  placeholder={t("IDS_ENTER_TOPIC")}
                  maxLength={100}
                  value={item.topic || ""}
                  onChange={(e: any) => {
                    setDataUser((prev: any) => {
                      const newOtherCategories = [...prev.otherCategories];
                      newOtherCategories[idx] = {
                        ...newOtherCategories[idx],
                        topic: e.target.value,
                      };
                      return {
                        ...prev,
                        otherCategories: newOtherCategories,
                      };
                    });
                  }}
                />
              </div>
              {totalActive > 1 && (
                <div
                  className="cursor-pointer flex items-center gap-1 min-w-[54px]"
                  onClick={() => {
                    setDataUser((prev: any) => {
                      const newOtherCategories = prev.otherCategories.filter(
                        (_: any, i: number) => i !== idx
                      );
                      return {
                        ...prev,
                        otherCategories: newOtherCategories,
                      };
                    });
                  }}
                >
                  <Image src={TrashRed.src} width={20} height={20} alt="" />
                  <p className="text-16-24 font-inter-500 text-red-error underline">
                    {t("IDS_DELETE")}
                  </p>
                </div>
              )}
            </div>
            <div className="block lg:hidden w-full h-[1px] bg-[#F5F5F5]" />
          </div>
        ))}
        <div className="flex items-start">
          <button
            className={clsx(
              "flex gap-1 text-14-20 font-inter-500 text-secondaryV3",
              totalActive >= 10 && "opacity-60 cursor-not-allowed"
            )}
            onClick={() => {
              setDataUser((prev: any) => {
                const newOtherCategories = [
                  ...(prev.otherCategories || []),
                  { subject: "", topic: "" },
                ];
                return {
                  ...prev,
                  otherCategories: newOtherCategories,
                };
              });
            }}
            disabled={totalActive >= 10}
          >
            <p>+</p>
            <p className="underline" style={{ textUnderlineOffset: "2px" }}>
              {t("IDS_ADD_SUBJECT")}
            </p>
          </button>
        </div>
      </div>
    );
  };
  useEffect(() => {
    if (listCategories && listCategories.length) {
      let arr: Array<any> = [];

      (detailProfile.categories || []).map((it: any) => {
        arr = [
          ...arr,
          ...(listCategories.filter((itF) => itF.value == it.id)[0]
            ?.subCategories || []),
        ];
      });

      setListSubCategories([...convertSelectData(arr, "id", "name")]);
    }
  }, [detailProfile, listCategories]);

  const onChangeListSubCategories = async (list: Array<any>) => {
    let arr: Array<any> = [];
    (list || []).map((it) => {
      arr = [...arr, ...(it.subCategories || [])];
    });

    setListSubCategories([...convertSelectData(arr, "id", "name")]);

    setDataUser((prev: any) => {
      prev["subCategories"] = [];
      return { ...prev };
    });
  };
  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D ">
      <TitleComponent title={`2. ${t("IDS_EXPERIENCE_DESCRIPTION")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div>{renderItem()}</div>
          <div>
            <CustomCheckbox
              label={
                <div className="text-14-20 lg:text-16-24 font-inter-500 text-black flex item-center lg:mt-0 mt-0.5">
                  {t("IDS_WANT_TO_REGISTER_NEW_SUBJECT")}
                </div>
              }
              onClickCheckBox={(el: any) => {
                setDataUser((prev: any) => {
                  const isChecked = !prev["isOtherCategory"];
                  return {
                    ...prev,
                    isOtherCategory: isChecked,
                    otherCategories: isChecked 
                      ? [...(prev.otherCategories || []), { subject: "", topic: "" }]
                      : [] // Xóa toàn bộ phần tử khi bỏ chọn
                  };
                });
              }}
              checkbox={dataUser["isOtherCategory"] ? true : false}
            />
            {dataUser["isOtherCategory"] && <div> {renderItem2()}</div>}
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <CustomMultiSelect
                label={t("IDS_CLASSES_YOU_CAN_TEACH")}
                listOption={listTeachingLevels}
                attribute={"teachingLevels"}
                dataAttribute={dataUser["teachingLevels"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                isRequired
                placeholder={t("IDS_SELECT_SAME_LEVEL")}
              />
            </div>
            <div className="flex-1">
              <CustomMultiSelect
                label={t("IDS_LANGUAGE")}
                listOption={listLanguage}
                attribute={"language"}
                dataAttribute={dataUser["language"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_SELECT_LANGUAGE_TEACH")}
                isRequired
              />
            </div>
          </div>
          <div className="text-14-20 md:text-16-24">
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_DETAILED_INTRO_TEACHER")}{" "}
              <span className="ml-1 text-sec-7">*</span>
            </div>
            <CustomEditor
              attribute={"description"}
              dataAttribute={dataUser["description"] || ""}
              data={dataUser}
              setData={setDataUser}
              initialData={dataUser["description"]}
              placeholder={t("IDS_ENTER_DETAIL_INTRO_TEACHER_EXAMPLE")}
            />
            <i className="text-14-20 text-[#454545]">
              {t("IDS_INTRO_TEACHER_SUB_DESCRIPTION")}
            </i>
          </div>
          <div className="text-14-20 md:text-16-24">
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_WORK_EXPERIENCE_DESCRIPTION")}{" "}
              <span className="ml-1 text-sec-7">*</span>
            </div>
            <CustomEditor
              attribute={"experiences"}
              dataAttribute={dataUser["experiences"] || ""}
              data={dataUser}
              setData={setDataUser}
              initialData={dataUser["experiences"]}
              placeholder={t("IDS_ENTER_WORK_EXPERIENCE_DESCRIPTION")}
            />
            <i className="text-14-20 text-[#454545]">
              {t("IDS_ENTER_WORK_EXPERIENCE_EXAMPLE")}
            </i>
          </div>
          <div>
            <CustomInputTextareaComponent
              label={t("IDS_ACHIEVEMENT_DESCRIPTION")}
              attribute={"achievement"}
              dataAttribute={dataUser["achievement"]}
              setData={setDataUser}
              data={dataUser}
              setValidate={setValidate}
              validate={validate}
              placeholder={t("IDS_ENTER_ACHIEVEMENT_DESCRIPTION")}
              isRequired
              hiddenMsgError
              maxLength={1500}
              rows={3}
              // disabled
            />
            <i className="text-14-20 text-[#454545]">
              {t("IDS_ENTER_ACHIEVEMENT_EXAMPLE")}
            </i>
          </div>
          <div>
            <CustomInputTextComponent
              label={t("IDS_TEACHER_INTRO_VIDEO")}
              attribute={"videoIntro"}
              dataAttribute={dataUser["videoIntro"]}
              setData={setDataUser}
              data={dataUser}
              setValidate={setValidate}
              validate={validate}
              placeholder={t("IDS_ENTER_VIDEO_LINK")}
              isRequired
              rules={[
                {
                  pattern: /^(https?|ftp)?:\/\/[^\s/$.?#].[^\s]*$|^$/,
                  message: t("IDS_INVALID_LINK"),
                },
              ]}
            />
            <div
              className={`text-12-16 md:text-14-20 text-gray-5c5c5c font-inter-400 italic flex flex-col gap-1 mt-2`}
            >
              <span>{t("IDS_TEACHER_INTRO_VIDEO_DESCRIPTION_1")}</span>
              <span>{t("IDS_TEACHER_INTRO_VIDEO_DESCRIPTION_2")}</span>
              <span>{t("IDS_TEACHER_INTRO_VIDEO_DESCRIPTION_3")}</span>
              <i>
                {t("IDS_TEACHER_INTRO_VIDEO_DESCRIPTION_4")}{" "}
                <a
                  href="https://www.youtube.com/watch?v=J7rvc8DWyKM"
                  target="_blank"
                  className="text-primary underline"
                >
                  {t("IDS_HERE")}{" "}
                </a>
              </i>
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default EditTeacherComponent;
