import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import IcX from "@mfc/assests/icons/course/ic_X.svg";
import Dialog from "@mui/material/Dialog";
import Hls from "hls.js";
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
import { getMaterialDownload } from "@mfc/helpers/api/course";
import { getCookie } from "cookies-next";
import { DOMAIN_URL } from "@mfc/helpers/constants/constants";
import { TEACHER_TOKEN } from "@mfc/helpers/constants/constants";

interface Props {
  children?: React.ReactNode;
  btnTitle?: string;
  files: FileUploader[];
  title?: string;
}

interface FileUploader {
  finalPath: string;
  id: string;
  name: string;
  type: string;
}

export const previewUrl = process.env.NEXT_PUBLIC_PROXY_URL || "";

// Danh sách các type file được hỗ trợ
const SUPPORTED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "video/mp4",
  "video/x-msvideo",
  "video/quicktime",
  "video/x-ms-wmv",
  "video/x-flv",
  "video/x-matroska",
  "video/webm",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
];

const FilesPreviewV2: React.FC<Props> = ({
  children,
  btnTitle = "Xem",
  title,
  files,
}) => {
  const [isOpenPreview, setIsOpenPreview] = useState<boolean>(false);
  const [indexSelected, setIndexSelected] = useState<number>(0);
  const [fileUrls, setFileUrls] = useState<{ [key: string]: string }>({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const fileSelected = files?.[indexSelected];
  const t = useTranslations();

  const onOpenPreview = () => {
    setIsOpenPreview(true);
  };

  const onClosePreview = () => {
    setIsOpenPreview(false);
    setIndexSelected(0);
    // Cleanup HLS khi đóng preview
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  };

  const isFileSupported = (file: FileUploader) => {
    if (file && file.type) {
      return SUPPORTED_FILE_TYPES.includes(file.type);
    }
    return false;
  };

  const getFileUrl = async (file: FileUploader) => {
    if (isVideo(file)) {
      return `${previewUrl}${file.finalPath}`;
    } else {
      const ref = await getMaterialDownload(file.id);
      return ref.data.data;
    }
  };

  const loadFileUrl = async (file: FileUploader) => {
    if (!fileUrls[file.id]) {
      const url = await getFileUrl(file);
      setFileUrls((prev) => ({ ...prev, [file.id]: url }));
    }
  };

  const getFileUrlSync = (file: FileUploader) => {
    return fileUrls[file.id] || "";
  };

  const isImage = (file: FileUploader) => {
    return file.type.startsWith("image/");
  };

  const isVideo = (file: FileUploader) => {
    return file.type.startsWith("video/");
  };

  const isOfficeFile = (file: FileUploader) => {
    return (
      file.type.includes("officedocument") ||
      file.type.includes("msword") ||
      file.type.includes("ms-powerpoint") ||
      file.type.includes("ms-excel")
    );
  };

  const isPDF = (file: FileUploader) => {
    return file.type === "application/pdf";
  };

  const isTextFile = (file: FileUploader) => {
    return file.type === "text/plain";
  };

  // Load file URLs when files change
  useEffect(() => {
    if (files && files.length > 0 && isOpenPreview) {
      files.forEach((file) => {
        loadFileUrl(file);
      });
    }
  }, [files, isOpenPreview]);

  // Khởi tạo HLS cho video
  useEffect(() => {
    if (fileSelected && isVideo(fileSelected) && videoRef.current && isOpenPreview) {
      const videoUrl = getFileUrlSync(fileSelected);

      if (!videoUrl) return;

      // Cleanup HLS cũ
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }

      if (Hls.isSupported()) {
        const token = getCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
        const hls = new Hls({
          xhrSetup: (xhr) => {
            if (token) {
              xhr.setRequestHeader("Authorization", `Bearer ${token}`);
            }
          },
        });
        hlsRef.current = hls;
        hls.loadSource(videoUrl);
        hls.attachMedia(videoRef.current);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (videoRef.current) {
            videoRef.current.play();
          }
        });
      } else if (
        videoRef.current.canPlayType("application/vnd.apple.mpegurl")
      ) {
        // Fallback cho Safari
        videoRef.current.src = videoUrl;
        videoRef.current.addEventListener("loadedmetadata", () => {
          if (videoRef.current) {
            videoRef.current.play();
          }
        });
      }
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [fileSelected, fileUrls, isOpenPreview]);

  const renderIFrame = (currentFile: FileUploader) => {
    if (!currentFile) return null;

    const isSupported = isFileSupported(currentFile);
    const fileUrl = getFileUrlSync(currentFile);

    if (!isSupported) {
      return (
        <div className="flex flex-col gap-[12px] justify-center items-center text-center max-w-[450px]">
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
              if (fileUrl) {
                window.open(fileUrl);
              }
            }}
          >
            {t("IDS_DOWNLOAD_FILE")}
          </BasicButton>
        </div>
      );
    }

    if (isImage(currentFile)) {
      return (
        <img
          src={fileUrl}
          alt={currentFile.name}
          className={"w-auto max-w-full max-h-full object-contain"}
        />
      );
    }

    if (isVideo(currentFile)) {
      return (
        <video
          ref={videoRef}
          controls
          className={"w-auto max-w-full max-h-full"}
          preload="metadata"
        >
          <source src={fileUrl} type={currentFile.type} />
          Your browser does not support the video tag.
        </video>
      );
    }

    if (isOfficeFile(currentFile)) {
      const encodedUrl = encodeURIComponent(fileUrl);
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

    if (isPDF(currentFile)) {
      return (
        <iframe
          src={fileUrl}
          className={"overflow-hidden flex items-center justify-center"}
          width={"100%"}
          height={"100%"}
          allowFullScreen={true}
        />
      );
    }

    if (isTextFile(currentFile)) {
      return (
        <iframe
          src={fileUrl}
          className={"overflow-hidden flex items-center justify-center"}
          width={"100%"}
          height={"100%"}
          allowFullScreen={true}
        />
      );
    }

    return null;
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
          className={`w-full h-full ${
            fileSelected && isFileSupported(fileSelected)
              ? "bg-black"
              : "bg-[#EDEEF0]"
          }  relative flex`}
        >
          <button
            className={
              "w-[32px] h-[32px] flex items-center justify-center absolute top-[12px] right-[380px] bg-white rounded-full z-10"
            }
            onClick={onClosePreview}
          >
            <Image src={IcX.src} alt={"IcX"} width={16} height={16} />
          </button>

          <div
            className={
              "flex-1 flex items-center justify-center px-[40px] lg:px-[120px] py-[40px]"
            }
          >
            {fileSelected && renderIFrame(fileSelected)}
          </div>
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

            {Array.isArray(files) && files.length > 0 && (
              <div className={"flex flex-col"}>
                {files.map((file, index) => {
                  const isActive = indexSelected === index;
                  const isVideoFile = isVideo(file);
                  const isImageFile = isImage(file);

                  return (
                    <React.Fragment key={index}>
                      <button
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
                            {isVideoFile ? (
                              <IcVideo
                                color={isActive ? "#252EAE" : "black"}
                                width={24}
                                height={24}
                              />
                            ) : isImageFile ? (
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
                            className={`font-inter-500 text-16-24 ${
                              isActive ? "text-primary" : "text-black"
                            } break-all`}
                          >
                            {file.name}
                          </span>
                        </span>
                      </button>

                      <div className={"my-[8px] px-[24px]"}>
                        <div className={"w-full h-[1px] bg-[#F5F5F5]"} />
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default FilesPreviewV2;
