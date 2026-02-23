import React, { useState } from "react";
import Image from "next/image";
import IcX from "@mfc/assests/icons/course/ic_X.svg";
import Dialog from "@mui/material/Dialog";
// import LinearProgress from '@mui/material/LinearProgress'
import {
  IcImageSquare,
  IcVideo,
  IcFile,
  IcDownloadSimple,
  IcCheck,
} from "@mfc/nobi-components/common/icons";
import clsx from "clsx";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import BirdOops from "@mfc/assests/images/bird-oops.png";
import { useTranslations } from "next-intl";

interface Props {
  children?: React.ReactNode;
  btnTitle?: string;
  files: any[];
  title?: string;
}

const FilesPreview: React.FC<Props> = ({
  children,
  btnTitle = "Xem",
  title,
  files,
}) => {
  const [isOpenPreview, setIsOpenPreview] = useState<boolean>(false);
  const [indexSelected, setIndexSelected] = useState<number>(0);
  const fileSelected = files[indexSelected];
  const t = useTranslations();
  const onOpenPreview = () => {
    setIsOpenPreview(true);
  };

  const onClosePreview = () => {
    setIsOpenPreview(false);
  };

  const isFileSupported = (file: any) => {
    if (file) {
      const type = file.contentType;
      // reference: https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types
      return (
        type.includes("image") ||
        type.includes("video") ||
        type.includes("audio") ||
        type.includes("pdf") ||
        type.includes("application/vnd.ms-powerpoint") || // .ppt
        type.includes("application/vnd.openxmlformats-officedocument.presentationml.presentation") || // .pptx
        type.includes("application/vnd.openxmlformats-officedocument.wordprocessingml.document") || // .docx
        type.includes("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") || // .xlsx
        type.includes("application/msword") // .doc
      );
    }
    return false;
  };

  const renderIFrame = (currentFile: any) => {
    if (currentFile) {
      const isImage = currentFile.contentType?.includes("image");
      const isVideo = currentFile.contentType?.includes("video");
      const isSupported = isFileSupported(currentFile);

      if (!isSupported) {
        return (
          <div
            className={
              "flex flex-col gap-[12px] justify-center items-center text-center max-w-[450px]"
            }
          >
            <div>
              <Image
                src={BirdOops.src}
                alt={"BirdOops"}
                width={118}
                height={112}
              />
            </div>
            <p className={"font-inter-400 text-16-24"}>
              {t("IDS_UNSUPPORTED_FILE_FORMAT")}
            </p>
            <BasicButton
              startIcon={<IcDownloadSimple />}
              variant={"contained"}
              color={"green"}
              size={"lg"}
              onClick={() => {
                window.open(currentFile.downloadUrl);
              }}
            >
              {t("IDS_DOWNLOAD_FILE")}
            </BasicButton>
          </div>
        );
      }

      if (isImage) {
        return (
          <img
            src={currentFile.downloadUrl}
            alt={currentFile.name}
            className={"w-auto max-w-full max-h-full"}
          />
        );
      }

      if (isVideo) {
        return (
          <video
            src={currentFile.downloadUrl}
            controls
            className={"w-auto max-w-full max-h-full"}
          />
        );
      }

      // For Office files (docx, xlsx, pptx) and PDF
      const isOfficeFile = currentFile.contentType?.includes("officedocument") || 
                          currentFile.contentType?.includes("msword") ||
                          currentFile.contentType?.includes("ms-powerpoint");

      if (isOfficeFile) {
        const encodedUrl = encodeURIComponent(currentFile.downloadUrl);
        return (
          <iframe
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodedUrl}`}
            className={"overflow-hidden flex items-center justify-center"}
            width={"100%"}
            height={"100%"}
            allowFullScreen={true}
          />
        );
      }

      // For PDF files
      return (
        <iframe
          src={currentFile.downloadUrl}
          className={"overflow-hidden flex items-center justify-center"}
          width={"100%"}
          height={"100%"}
          allowFullScreen={true}
        />
      );
    }
    return "";
  };

  return (
    <>
      {children ? (
        <div onClick={onOpenPreview}>{children}</div>
      ) : (
        <button
          className={
            "font-inter-500 text-16-24 text-primary tracking-[0.2px] hover:underline"
          }
          onClick={onOpenPreview}
        >
          {btnTitle}
        </button>
      )}

      <Dialog
        open={isOpenPreview}
        onClose={onClosePreview}
        fullScreen={true}
        maxWidth={false}
      >
        <div
          className={`w-full h-full ${isFileSupported(fileSelected) ? "bg-black" : "bg-[#EDEEF0]"
            }  relative flex`}
        >
          <button
            className={
              "w-[32px] h-[32px] flex items-center justify-center absolute top-[12px] right-[32px] bg-white rounded-full"
            }
            onClick={onClosePreview}
          >
            <Image src={IcX.src} alt={"IcX"} width={16} height={16} />
          </button>
          <div
            className={clsx(
              "w-[348px] min-w-[348px] bg-white flex flex-col gap-[24px] py-[24px]",
              "h-screen overflow-y-auto overflow-x-hidden"
            )}
          >
            <div className={"w-full"}>
              <h5
                className={
                  "font-inter-700 text-20-28 text-black tracking-[0.2px] px-[24px] line-clamp-2"
                }
              >
                {title}
              </h5>
            </div>

            {/*<div className={'w-full px-[24px]'}>*/}
            {/*  <p className={'font-inter-700 text-12-16 mb-[2px]'}>*/}
            {/*    {indexSelected + 1}/{files.length}*/}
            {/*  </p>*/}
            {/*  <LinearProgress*/}
            {/*    variant="determinate"*/}
            {/*    value={((indexSelected + 1) / files.length) * 100}*/}
            {/*    color={'success'}*/}
            {/*  />*/}
            {/*</div>*/}

            {Array.isArray(files) && files.length > 0 && (
              <div className={"flex flex-col"}>
                {files.map((file, index) => {
                  // const isSelected = indexSelected >= index
                  const isActive = indexSelected === index;
                  const isVideo = file && file.contentType?.includes("video");
                  const isImage = file && file.contentType?.includes("image");
                  return (
                    <>
                      <button
                        key={index}
                        className={clsx(
                          "flex items-center gap-[10px] py-[4px] px-[24px]",
                          "hover:bg-[#DDE9FF]",
                          {
                            "bg-[#DDE9FF]": isActive,
                          }
                        )}
                        onClick={() => setIndexSelected(index)}
                      >
                        <span
                          className={clsx(
                            "w-[16px] h-[16px] min-w-[16px]",
                            "flex items-center justify-center rounded-full",
                            "hoveer:bg-primary",
                            `${isActive ? "bg-primary" : "bg-[#D1D1D1]"} `
                          )}
                        >
                          <IcCheck />
                        </span>
                        <span
                          className={"flex items-center gap-[4px] text-left"}
                        >
                          <span className={"min-w-[24px]"}>
                            {isVideo ? (
                              <IcVideo
                                color={isActive ? "#252EAE" : "black"}
                                width={24}
                                height={24}
                              />
                            ) : isImage ? (
                              <IcImageSquare
                                color={isActive ? "#252EAE" : "black"}
                                width={24}
                                height={24}
                              />
                            ) : (
                              <IcFile
                                color={isActive ? "#252EAE" : "black"}
                                width={24}
                                height={24}
                              />
                            )}
                          </span>
                          <span
                            className={`font-inter-500 text-16-24 ${isActive ? "text-primary" : "text-black"
                              } break-all`}
                          >
                            {file.name}
                          </span>
                        </span>
                      </button>

                      <div className={"my-[8px] px-[24px]"}>
                        <div className={"w-full h-[1px] bg-[#F5F5F5]"} />
                      </div>
                    </>
                  );
                })}
              </div>
            )}
          </div>

          <div
            className={
              "flex-1 flex items-center justify-center px-[40px] lg:px-[120px] py-[40px]"
            }
          >
            {renderIFrame(fileSelected)}
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default FilesPreview;
