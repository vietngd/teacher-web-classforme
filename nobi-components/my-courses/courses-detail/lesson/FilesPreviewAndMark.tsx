import IcX from "@mfc/assests/icons/course/ic_X.svg";
import Dialog from "@mui/material/Dialog";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
// import LinearProgress from '@mui/material/LinearProgress'
import BirdOops from "@mfc/assests/images/bird-oops.png";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import {
  IcCheck,
  IcDownloadSimple,
  IcFile,
  IcImageSquare,
  IcVideo,
} from "@mfc/nobi-components/common/icons";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import AssignmentFileStudent from "@mfc/nobi-components/common/assignment/AssignmentFileStudent";
import { useGetStudentAssignment } from "@mfc/nobi-hooks/my-courses/useGetStudentAssignment";

interface Props {
  children?: React.ReactNode;
  btnTitle?: string;
  files: any[];
  title?: string;
  data?: any;
  show: boolean;
  onClose: () => void;
}

const FilesPreviewAndMark: React.FC<Props> = ({
  children,
  btnTitle = "Xem",
  title,
  data,
  show,
  onClose,
  files,
}) => {
  const [indexSelected, setIndexSelected] = useState<number>(0);
  const fileSelected = files[indexSelected];
  const t = useTranslations();
  const [loading, setLoading] = useState<boolean>(true);
  const [assigmentDetail, setAssignmentDetail] = useState<any>();
  const [requestGetStudentAssignment] = useGetStudentAssignment();
  const fileRef = useRef<HTMLInputElement>(null);
  const [submitedFiles, setSubmitedFiles] = useState<any>([]);
  const [uploadedFiles, setUploadedFiles] = useState<any>([]);

  const getDetailAssignment = async () => {
    requestGetStudentAssignment(
      data?.studentAssignment?.id || "",
      setLoading,
      (data: any) => {
        setAssignmentDetail(data);
        setSubmitedFiles(data?.studentAssignment?.suggestionFiles || []);
      },
      (err: any) => { }
    ).then((r) => { });
  };

  useEffect(() => {
    if (data?.studentAssignment?.id) {
      getDetailAssignment().then((r) => { });
    }
  }, [data?.studentAssignment?.id]);

  useEffect(() => {
    console.log("data", data);
  }, [data]);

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
    <Dialog open={show} onClose={onClose} fullScreen={true} maxWidth={false}>
      <div
        className={`w-full h-full ${isFileSupported(fileSelected) ? "bg-black" : "bg-[#EDEEF0]"
          }  flex`}
      >
        <div
          className={
            "flex-1 relative flex items-center justify-center px-[40px] lg:px-[120px] py-[40px]"
          }
        >
          <button
            className={
              "w-[32px] h-[32px] flex items-center justify-center absolute top-[12px] right-[32px] bg-white rounded-full"
            }
            onClick={onClose}
          >
            <Image src={IcX.src} alt={"IcX"} width={16} height={16} />
          </button>
          {renderIFrame(fileSelected)}
        </div>
        <div
          className={clsx(
            "w-[348px] min-w-[348px] bg-white flex flex-col gap-4 py-[24px]",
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
          <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
            {Array.isArray(files) && files.length > 0 && (
              <div className={"flex flex-col"}>
                {files.map((file, index) => {
                  // const isSelected = indexSelected >= index
                  const isLast = index === files.length - 1;
                  const isActive = indexSelected === index;
                  const isVideo = file && file.contentType?.includes("video");
                  const isImage = file && file.contentType?.includes("image");
                  return (
                    <>
                      <button
                        key={index}
                        className={clsx(
                          "flex items-center gap-[10px] py-2 px-[24px]",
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
                            title={file.name}
                            className={`font-inter-500 text-16-24 line-clamp-2 ${isActive ? "text-primary" : "text-black"
                              } break-all`}
                          >
                            {file.name}
                          </span>
                        </span>
                      </button>
                      <div>
                        <div
                          className={`w-full bg-[#F5F5F5] ${isLast ? "h-[2px]" : "h-[1px]"
                            }`}
                        />
                      </div>
                    </>
                  );
                })}
              </div>
            )}
          </div>
          <AssignmentFileStudent
            assigmentDetail={assigmentDetail}
            setAssignmentDetail={setAssignmentDetail}
            uploadedFiles={uploadedFiles || []}
            setUploadedFiles={setUploadedFiles}
            submitedFiles={submitedFiles || []}
            setSubmitedFiles={setSubmitedFiles}
            fileRef={fileRef}
            dataStudent={data}
            onRefreshData={getDetailAssignment}
          />
        </div>
      </div>
    </Dialog>
  );
};

export default FilesPreviewAndMark;
