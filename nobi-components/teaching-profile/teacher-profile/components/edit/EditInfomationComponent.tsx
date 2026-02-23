import CropImage from "@mfc/components/crop-image/CropImage";
import { createUploadUrl } from "@mfc/helpers/api/account";
import { uploadToGoogleStorageDocument } from "@mfc/helpers/utils/course";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { Avatar } from "@mui/material";
import Image from "next/image";
import { Fragment, useState } from "react";
import CustomInputTextareaComponent from "../CustomInputTextareaComponent";
import CustomInputTextComponent from "../CustomInputTextComponent";
import CustomMultiSelect from "../CustomMultiSelectComponent";
import CustomSelectComponent from "../CustomSelectComponent";
import TitleComponent from "../TitleComponent";
// import IcClose from "@mfc/assests/icons/ic_close_x.svg";
import TrashRed from "@mfc/assests/icons/TrashRed.svg";
import BasicInput from "@mfc/components/common/v3/BasicInput";
import { isEmpty } from "@mfc/helpers/utils/common";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { CustomDatePickerComponent } from "../CustomDatePickerComponent";
import EditCertificateComponent from "./EditCertificateComponent";
import EditDegreeCertificateComponent from "./EditDegreeCertificateComponent";
const CustomEditor = dynamic(() => import("../../../../common/custom-editor"), {
  ssr: false,
});
interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listCategories: Array<any>;
  listLanguage: Array<any>;
  detailProfile: any;
  listCurrentWorks: Array<any>;
  listTeachingLevels: Array<any>;
  listFile: Array<any>;
  setListFile: Function;
  listDegree: Array<any>;
  setListDegree: Function;
  listDegreeOptions: Array<any>;
  listCertificateOptions: Array<any>;
}

const EditInfomationComponent = (props: Props) => {
  const {
    dataUser,
    setDataUser,
    setValidate,
    validate,
    listLanguage,
    listCategories,
    detailProfile,
    listCurrentWorks,
    listTeachingLevels,
    listFile,
    setListFile,
    listDegree,
    setListDegree,
    listDegreeOptions,
    listCertificateOptions,
  } = props;
  const { profile } = useAppSelector((state) => state.common);
  const dispatch = useAppDispatch();
  const t = useTranslations();
  // const [listSubCategories, setListSubCategories] = useState<Array<any>>([]);
  const [loading, setLoading] = useState<boolean>(false);
  // useEffect(() => {
  //   if (listCategories && listCategories.length) {
  //     let arr: Array<any> = [];

  //     (detailProfile.categories || []).map((it: any) => {
  //       arr = [
  //         ...arr,
  //         ...(listCategories.filter((itF) => itF.value == it.id)[0]
  //           ?.subCategories || []),
  //       ];
  //     });

  //     setListSubCategories([...convertSelectData(arr, "id", "name")]);
  //   }
  // }, [detailProfile, listCategories]);

  // const onChangeListSubCategories = async (list: Array<any>) => {
  //   let arr: Array<any> = [];
  //   (list || []).map((it) => {
  //     arr = [...arr, ...(it.subCategories || [])];
  //   });

  //   setListSubCategories([...convertSelectData(arr, "id", "name")]);

  //   setDataUser((prev: any) => {
  //     prev["subCategories"] = [];
  //     return { ...prev };
  //   });
  // };

  const getUrlImg = async (file: any, fileName: string) => {
    try {
      setLoading(true);
      const { data } = await createUploadUrl({
        originalFileName: fileName, // tên file
        contentType: file.type, // loại file, ví dụ: "image/png"
        size: file.size.toString(), // kích thước file, tính theo bytes
        // location: profile?.id, // id của user, để tiện tra cứu
      });
      if (data?.data?.url) {
        const { headers, uploadUrl, url } = data?.data;
        await uploadToGoogleStorageDocument(file, uploadUrl, headers);
        setDataUser((prev: any) => {
          prev["avatar"] = url;
          return { ...prev };
        });
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message:
            error?.data?.code === "error.storage.limitFileSize"
              ? t("IDS_FILE_SIZE_LIMIT_25MB")
              : error?.data?.message || t("IDS_ERROR_OCCURRED"),
          type: "error",
          show: true,
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const renderAvatar = () => {
    if (dataUser["avatar"]) {
      return (
        <Image
          src={dataUser["avatar"]}
          alt="user"
          className="w-[220px] h-[220px] object-cover rounded-xl"
          width={220}
          height={220}
        />
      );
    }
    if (profile?.avatar) {
      return (
        <Image
          src={profile?.avatar}
          alt="user"
          className="w-[220px] h-[220px] object-cover rounded-xl"
          width={220}
          height={220}
        />
      );
    }
    return (
      <Avatar
        sx={{ width: 220, height: 220 }}
        className="uppercase text-64-64 font-inter-700 h-[220px] object-cover rounded-xl bg-primary"
      >
        {profile?.name?.substring(0, 1)}
      </Avatar>
    );
  };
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
            let listCategoriesOptions = [...listCategories].filter(
              (v) =>
                !dataUser.categories?.includes(v.id) ||
                (!isEmpty(dataUser[el]) && v.id === dataUser[el])
            );

            let categoriesSelectedOptions = [...listCategories].filter(
              (v) => !isEmpty(dataUser[el]) && v.id === dataUser[el]
            )?.[0];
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
                    label=""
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
                      label=""
                      labelErr="Chủ đề"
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

  const renderWorkplaceFields = () => {
    if (!dataUser.currentWork) return null;

    switch (dataUser.currentWork) {
      case "STUDENT": // Giả sử 1 là mã của "Sinh viên"
        return (
          <div className="flex w-full gap-4 lg:gap-5">
            <div className="flex-1">
              <BasicInput
                label={t("IDS_MAJOR")}
                value={dataUser["major"]}
                onChange={(e: any) => {
                  setDataUser((prev: any) => {
                    return {
                      ...prev,
                      major: e.target.value,
                    };
                  });
                }}
                placeholder={t("IDS_ENTER_MAJOR")}
                isRequired
                autoFocus={!isEmpty(dataUser["major"])}
                type="text"
              />
            </div>
            <div className="flex-1">
              <BasicInput
                label={t("IDS_SCHOOL_STUDENT")}
                value={dataUser["school"]}
                onChange={(e: any) => {
                  setDataUser((prev: any) => {
                    return {
                      ...prev,
                      school: e.target.value,
                    };
                  });
                }}
                placeholder={t("IDS_ENTER_SCHOOL_STUDENT")}
                isRequired
                type="text"
              />
            </div>
          </div>
        );

      case "TEACHER": // Giả sử 2 là mã của "Giáo viên"
        return (
          <div>
            <BasicInput
              label={t("IDS_ENTER_CURRENT_WORK")}
              isRequired
              placeholder={t("IDS_ENTER_CURRENT_WORK_PLACEHOLDER")}
              maxLength={100}
              value={dataUser.workplace || ""}
              onChange={(e: any) => {
                setDataUser((prev: any) => {
                  return {
                    ...prev,
                    workplace: e.target.value,
                  };
                });
              }}
            />
          </div>
        );
      case "OTHER":
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D">
      <TitleComponent title={`1. ${t("IDS_GENERAL_INFO")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-10">
            <div className="">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_AVATAR")} <span className="text-sec-7">*</span>
              </div>
              <div className="flex flex-col gap-6">
                {renderAvatar()}
                <div className="flex-1">
                  {/* <button
                    className={clsx(
                      "px-[12px] py-[8px] lg:px-[16px] lg:py-[8px]",
                      "text-14-20 lg:text-16-24",
                      "h-[36px] lg:h-[40px]",
                      "gap-2",
                      "cursor-pointer relative",
                      "inline-flex items-center justify-center rounded-[4px] normal-case border-2 border-button-primary text-button-primary font-inter-500"
                    )}
                  >
                    <CameraAltOutlinedIcon />
                    Tải hình ảnh
                    <input
                      type="file"
                      onChange={(e) => {
                        handleAvatarChange(e);
                      }}
                      className={
                        "opacity-0 absolute inset-0 cursor-pointer hover:file:cursor-pointer"
                      }
                    />
                  </button> */}
                  <CropImage handleSuccess={getUrlImg} />
                  <div className="mt-1 lg:text-14-20 text-12-16">
                    {t("IDS_MAX_SIZE_25MB")} <br />
                    {t("IDS_JPG_JPEG_PNG_FORMAT")}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-3 lg:gap-5">
              <div>
                <CustomInputTextComponent
                  label={t("IDS_FULL_NAME")}
                  attribute={"name"}
                  dataAttribute={dataUser["name"]}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_FULL_NAME")}
                  isRequired
                  autoFocus={!isEmpty(dataUser["name"])}
                  hiddenMsgError
                  maxLength={60}
                />
              </div>
              <div>
                <div className="text-14-20 font-inter-500 lg:text-16-24">
                  {t("IDS_DATE_OF_BIRTH")} <span className="text-sec-7">*</span>
                </div>
                <CustomDatePickerComponent
                  value={
                    dataUser["birthDate"]
                      ? new Date(dataUser["birthDate"])
                      : undefined
                  }
                  onChange={(date) => {
                    setDataUser((prev: any) => {
                      prev["birthDate"] = date;
                      return { ...prev };
                    });
                  }}
                  placeholder={t("IDS_SELECT_DATE_OF_BIRTH_PLACEHOLDER")}
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_PHONE_NUMBER")}
                  attribute={"phone"}
                  dataAttribute={dataUser["phone"]}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_PHONE_NUMBER")}
                  isRequired
                  autoFocus={!isEmpty(dataUser["phone"])}
                  hiddenMsgError
                  type="tel"
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_EMAIL")}
                  attribute={"email"}
                  dataAttribute={dataUser["email"]}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_EMAIL")}
                  isRequired
                  hiddenMsgError
                  autoFocus={!isEmpty(dataUser["email"])}
                  type="email"
                />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <CustomSelectComponent
              label={t("IDS_CURRENT_POSITION")}
              listOption={listCurrentWorks}
              attribute={"currentWork"}
              dataAttribute={dataUser["currentWork"]}
              setData={setDataUser}
              data={dataUser}
              setValidate={setValidate}
              validate={validate}
              hiddenSearch
              isRequired
              placeholder={t("IDS_SELECT_CURRENT_POSITION")}
            />
          </div>
          {renderWorkplaceFields()}
          <EditDegreeCertificateComponent
            dataUser={dataUser}
            title={t("IDS_DEGREE_CERTIFICATE")}
            placeholder={t("IDS_DEGREE_CERTIFICATE_PLACEHOLDER")}
            setDataUser={setDataUser}
            setValidate={setValidate}
            value="degreeDescription"
            validate={validate}
            listFile={listDegree}
            setListFile={setListDegree}
            options={listDegreeOptions}
            isRequired
          />
          <EditCertificateComponent
            dataUser={dataUser}
            value="certificateDescription"
            title={t("IDS_CERTIFICATE_DESCRIPTION")}
            placeholder={t("IDS_CERTIFICATE_DESCRIPTION_PLACEHOLDER")}
            setDataUser={setDataUser}
            setValidate={setValidate}
            validate={validate}
            listFile={listFile}
            setListFile={setListFile}
            options={listCertificateOptions}
          />
          <div>
            <CustomInputTextareaComponent
              label={t("IDS_SHORT_INTRO_TEACHER")}
              attribute={"headline"}
              dataAttribute={dataUser["headline"]}
              setData={setDataUser}
              data={dataUser}
              setValidate={setValidate}
              validate={validate}
              placeholder={t("IDS_ENTER_SHORT_INTRO_TEACHER")}
              isRequired
              hiddenMsgError
              maxLength={150}
              rows={2}
              // disabled
            />
            <div className="pt-2 md:text-14-20 text-12-16 text-gray-5c5c5c font-inter-400 italic">
              {t("IDS_ENTER_SHORT_INTRO_TEACHER_DESCRIPTION")}
            </div>
          </div>
          {/* <div>
            <p className="text-14-20 md:text-16-24 font-inter-500 mb-2">
              {t("IDS_SUBJECT_TOPIC")}&nbsp;
              <span className="text-sec-7">*</span>
            </p>
            {renderItem()}
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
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
            <div className="flex-1">
              <CustomMultiSelect
                label={t("IDS_CLASSES_YOU_CAN_TEACH")}
                listOption={listTeachingLevels}
                attribute={"teachingLevels"}
                dataAttribute={dataUser["teachingLevels"]}
                setData={setDataUser}
                data={dataUser}
                // setValidate={setValidate}
                // validate={validate}
                // isRequired
                placeholder={t("IDS_SELECT_SAME_LEVEL")}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <CustomInputTextComponent
                label={t("IDS_PERMANENT_ADDRESS")}
                attribute={"address"}
                dataAttribute={dataUser["address"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_ENTER_PERMANENT_ADDRESS")}
                isRequired
                hiddenMsgError
                maxLength={200}
              />
            </div>
            <div className="flex-1">
              <CustomInputTextComponent
                label={t("IDS_PERSONAL_TAX_CODE")}
                attribute={"taxCode"}
                dataAttribute={dataUser["taxCode"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_ENTER_PERSONAL_TAX_CODE")}
                isRequired
                hiddenMsgError
                maxLength={60}
              />
            </div>
          </div> */}
        </div>
      </TitleComponent>
    </div>
  );
};

export default EditInfomationComponent;
