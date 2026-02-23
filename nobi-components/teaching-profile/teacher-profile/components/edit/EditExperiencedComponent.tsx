import IcUploadSimple from "@mfc/assests/icons/IcUploadSimple.svg";
import IcCloseBlue from "@mfc/assests/icons/ic-close-blue-100.svg";
import clsx from "clsx";
import TitleComponent from "../TitleComponent";

import { useRef } from "react";

import { useHandleUploadCertificate } from "@mfc/nobi-hooks/account/useHandleUploadCertificate";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { setToast } from "@mfc/redux/slices/common";
import { checkFileType } from "@mfc/helpers/utils/validate";
import { EXCLUDEDTYPE } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";
const CustomEditor = dynamic(() => import("../../../../common/custom-editor"), {
  ssr: false,
});
interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  listFile: Array<any>;
  setListFile: Function;
}

const EditExperiencedComponent = (props: Props) => {
  const {
    dataUser,
    setDataUser,
    setValidate,
    validate,
    setListFile,
    listFile,
  } = props;
  const t = useTranslations();
  const dispatch = useDispatch();
  const fileRef = useRef<HTMLInputElement>(null);
  const convertFile = (list: Array<any>) => {
    let arr: Array<any> = [];
    (list || []).map((it) => {
      arr = [
        ...arr,
        {
          fileName: it.name,
          label: it.name,
          url: it.url,
          contentType: it.contentType,
          fileSize: it.fileSize,
        },
      ];
    });
    return arr;
  };
  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const [requestSubmit] = useHandleUploadCertificate();

    let listFiles = event?.target?.files || ([] as File[]);
    // let _listFile = await requestSubmit(listFile as any[]);
    let _listFiles = [];
    for (const file of listFiles) {
      const isSupported = checkFileType(file, EXCLUDEDTYPE);
      const validateFileSize = file.size < 25000000;
      if (!validateFileSize) {
        dispatch(
          setToast({
            message: t("IDS_AVATAR_SIZE_LIMIT"),
            type: "error",
            show: true,
          })
        );
        continue;
      }
      if (isSupported) {
        _listFiles.push(file);
      } else {
        dispatch(
          setToast({
            message: t("IDS_SELECT_CERTIFICATE_FORMAT"),
            type: "error",
            show: true,
          })
        );
      }
    }
    const newFiles = await requestSubmit(_listFiles as any[]);
    setListFile([
      ...listFile,
      ...convertFile(newFiles.files),
      ...convertFile(newFiles.images),
      // ...newFiles.videos,
    ]);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed	">
      <TitleComponent title={`3. ${t("IDS_EXPERIENCE_CERTIFICATES")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="text-14-20 md:text-16-24">
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_LIST_EXPERIENCE_CERTIFICATES")}
              <span className="ml-1 text-sec-7">*</span>
            </div>
            <CustomEditor
              attribute={"experiences"}
              dataAttribute={dataUser["experiences"] || ""}
              data={dataUser}
              setData={setDataUser}
              initialData={dataUser["experiences"]}
              placeholder={t("IDS_ENTER_EXPERIENCE")}
            />
            <div className={`mt-1 text-12-16 md:text-14-20 text-gray-5c5c5c font-inter-400 italic flex flex-col gap-1`}>
              <span>{t('IDS_LIST_EXPERIENCE_CERTIFICATES_DESCRIPTION')}</span>
            </div>
          </div>

          <div>
            {/* <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              Chứng chỉ
            </div> */}
            {!isEmpty(listFile) ? (
              <div className="flex flex-col gap-2 mb-3">
                {(listFile || []).map((it, idx) => {
                  return (
                    <div className="flex" key={idx}>
                      <div
                        key={idx}
                        className="overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                      >
                        <div className="one-line-text">{it.fileName}</div>
                        <div className="m-auto">
                          <Image
                            src={IcCloseBlue.src}
                            alt="ic-close"
                            className="cursor-pointer"
                            width={16}
                            height={16}
                            onClick={() => {
                              setListFile(
                                (listFile || []).filter(
                                  (item) => item.url !== it.url
                                )
                              );
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}

            <div className="flex gap-2 items-center flex-row">
              <button
                className={clsx(
                  "px-[12px] py-[8px] lg:px-[16px] lg:py-[8px]",
                  "text-14-20 lg:text-16-24",
                  "h-[36px] lg:h-[40px] w-[149px]",
                  "gap-2",
                  "cursor-pointer relative",
                  "inline-flex items-center justify-center rounded-[4px] normal-case border-2 border-button-primary text-button-primary font-inter-500"
                )}
              >
                <Image
                  src={IcUploadSimple.src}
                  alt="upload"
                  width={24}
                  height={24}
                />
                {t("IDS_UPLOAD")}
                <input
                  type="file"
                  onChange={(e) => handleImportFile(e)}
                  accept=".png,.jpeg,.jpg,.pdf,.doc,.docx"
                  className={
                    "opacity-0 absolute inset-0 cursor-pointer hover:file:cursor-pointer"
                  }
                  ref={fileRef}
                  multiple
                />
              </button>
              <div className="lg:text-14-20 text-12-16">
                {t("IDS_MAX_SIZE_25MB")} <br />
                {t("IDS_JPG_JPEG_PNG_FORMAT")}
              </div>
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default EditExperiencedComponent;
