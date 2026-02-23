import UploadSimple from "@mfc/assests/icons/course/UploadSimple.svg";
import IcX from "@mfc/assests/icons/course/ic_X.svg";
import api from "@mfc/helpers/api/api";
import { uploadToGoogleStorageDocument } from "@mfc/helpers/utils/course";
import { MyDatePicker } from "@mfc/nobi-components/common/input/MyDatePicker";
import { TimePickerV2 } from "@mfc/nobi-components/common/input/TimePickerV2";
import FilesPreview from "@mfc/nobi-components/my-courses/courses-detail/lesson/FilesPreview";
import { setToast } from "@mfc/redux/slices/common";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

interface Props {
  data: any;
  onChangeData: (field: string, value: any) => void;
  lessonTitle?: string;
  isPublished?: boolean;
  isNextLessonPresent?: boolean;
}

const LessonMasterial: React.FC<Props> = ({
  data,
  onChangeData,
  lessonTitle,
  isPublished,
  isNextLessonPresent,
}) => {
  const dispatch = useDispatch();
  const inputFile = useRef<HTMLInputElement>(null);
  const t = useTranslations();
  const [time, setTime] = useState<{
    hour: number;
    minute: number;
    valueTimeString: string;
  }>({ hour: data.hour, minute: data.minute, valueTimeString: "" });
  const [fileUploaded, setFileUploaded] = useState<any[]>([]);
  const [fileUploading, setFileUploading] = useState<any>({});

  useEffect(() => {
    if (data && Array.isArray(data.files)) {
      setFileUploaded([...data.files]);
    }
    if (data.enablePublishAt) {
      setTime({
        hour: data.hour,
        minute: data.minute,
        valueTimeString: getValueTimeString(data.hour, data.minute),
      });
    }
  }, [data]);

  const getValueTimeString = (hour: number, minute: number) => {
    if (Number.isInteger(hour) && Number.isInteger(minute)) {
      let _hour = hour < 10 ? `0${hour}` : `${hour}`;
      let _minute = minute < 10 ? `0${minute}` : `${minute}`;
      return _hour + ":" + _minute;
    }
    return "";
  };

  const onRemoveUploadedFile = (index: number) => {
    setFileUploaded((prevState) => {
      const clone = [...prevState];
      clone.splice(index, 1);
      onChangeData("files", clone);
      return clone;
    });
  };

  const onRemoveFileUploading = (key: string) => {
    setFileUploading((prevState: any) => {
      const clone = { ...prevState };
      delete clone[key];
      return clone;
    });
  };

  const onImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = [...(event?.target?.files || [])];
    let filesAndKey: any = {};
    let totalSizeInBytes = fileUploaded.reduce(
      (totalSize, item) => totalSize + (item.fileSize || item.size),
      0
    );
    for (let i = 0; i < files.length; i++) {
      const key = uuidv4();
      filesAndKey[key] = files[i];
      totalSizeInBytes += files[i].size;
    }
    // validate: Tổng dung lượng tối đa là 2GB
    const totalSizeToMB = totalSizeInBytes / (1024 * 1024);
    if (totalSizeToMB > 2 * 1024) {
      dispatch(
        setToast({
          message: t("IDS_MAX_TOTAL_SIZE_2GB_MATERIAL"),
          type: "error",
          show: true,
        })
      );
      return;
    }

    setFileUploading(filesAndKey);
    for (let key in filesAndKey) {
      const file = filesAndKey[key];
      const isVideo = file.type.includes("video/");
      api({
        url: `/assets/v1/files/create-signed-upload-url`,
        method: "post",
        data: {
          originalFileName: file.name,
          contentType: file.type,
          size: file.size.toString(),
        },
        headers: {
          "x-uploader-code": isVideo ? "cfm-video-zz" : "cfm-document-zz",
        },
        onUploadProgress: ({ progress }: any) => {
          setFileUploading((prevState: any) => {
            const clone = { ...prevState };
            if (clone[key]) clone[key].progress = progress * 20;
            return clone;
          });
        },
      })
        .then((res) => {
          const resData = res.data.data;
          const { headers, uploadUrl, url, previewUrl } = resData;
          let intervalUpload = setInterval(() => {
            setFileUploading((prevState: any) => {
              const clone = { ...prevState };
              if (clone[key] && clone[key].progress < 95) {
                clone[key].progress = clone[key].progress + 5;
              }
              return clone;
            });
          }, 1000);
          uploadToGoogleStorageDocument(file, uploadUrl, headers).then(() => {
            clearInterval(intervalUpload);
            setFileUploading((prevState: any) => {
              const clone = { ...prevState };
              if (clone[key]) clone[key].progress = 100;
              return clone;
            });
            setFileUploaded((prevState) => {
              const clone = [
                ...prevState,
                {
                  url,
                  downloadUrl: previewUrl,
                  name: file.name,
                  contentType: file.type,
                  fileSize: file.size,
                },
              ];
              onChangeData("files", clone);
              return clone;
            });
          });
        })
        .catch((err: any) => {
          dispatch(
            setToast({
              message: err?.data?.message || t("IDS_REVIEW_FEEDBACK"),
              type: "error",
              show: true,
            })
          );
          setFileUploading((prevState: any) => {
            const clone = { ...prevState };
            delete clone[key];
            return clone;
          });
        });
    }
  };

  const renderStatus = (data: any) => {
    const getStatus = () => {
      const material = data;

      // Chưa tải lên - không có files
      if (!material?.files || material.files.length === 0) {
        return {
          label: "IDS_NOT_UPLOADED",
          bgColor: "bg-[#FFF6E9]",
          textColor: "text-[#FB9F21]",
        };
      }

      // Nháp - có file và status DRAFT
      if (material.status === "DRAFT") {
        return {
          label: "IDS_SAVE_DRAFT_2",
          bgColor: "bg-[#F5F5F5]",
          textColor: "text-black",
        };
      }

      // Đã published nhưng chưa đến thời gian hiển thị
      if (
        material.status === "PUBLISHED" &&
        material.schedulePublishAt &&
        new Date(material.schedulePublishAt) > new Date()
      ) {
        return {
          label: "IDS_NOT_DISPLAYED",
          bgColor: "bg-[#DDE9FF]",
          textColor: "text-[#2178FB]",
        };
      }

      // Đã hiển thị
      if (
        material.status === "PUBLISHED" &&
        (!material.schedulePublishAt ||
          new Date(material.schedulePublishAt) <= new Date())
      ) {
        return {
          label: "IDS_DISPLAYED",
          bgColor: "bg-green-DF",
          textColor: "text-text-primary",
        };
      }

      return {
        label: "IDS_UNDEFINED_STATUS",
        bgColor: "bg-[#F5F5F5]",
        textColor: "text-black",
      };
    };

    const status = getStatus();
    return (
      <div className="flex flex-col gap-2">
        <div
          className={`
      inline-flex items-center w-fit justify-center
      px-2 py-1 rounded h-5
      text-12-16 font-inter-500
      ${status.bgColor} ${status.textColor}
    `}
        >
          {t(status.label)}
        </div>
      </div>
    );
  };

  return (
    <div className={"flex flex-col gap-[16px]"}>
      <h4
        className={clsx(
          "font-inter-700 text-20-28 tracking-[0.2px]",
          "border-disabled border-b pb-[8px]",
          "flex items-center gap-[8px]"
        )}
      >
        <span>{t("IDS_LECTURES")} </span>
        <span className={"font-inter-500 text-12-16 tracking-[0.2px]"}>
          {renderStatus(data)}
        </span>
      </h4>
      {/*<div className={'w-full bg-disabled h-[1px] mt-[8px] mb-[16px]'} />*/}
      <label className={"flex flex-col gap-[8px] items-start"}>
        <p className={"font-inter-500 text-16-24 text-black"}>
          {t("IDS_LECTURE_TITLE")}{" "}
          <span className={"text-red-error"}>&nbsp;*</span>
        </p>
        <input
          className={clsx(
            "bg-blue-100 font-inter-400 text-16-24 tracking-[0.2px] text-black",
            "px-[16px] py-[8px] rounded-[4px]",
            "border border-blue-200",
            "w-full outline-0",
            "disabled:bg-disabled disabled:border-gray-1D disabled:cursor-not-allowed"
          )}
          placeholder={t("IDS_ENTER_TITLE")}
          value={data.name || ""}
          onChange={(event) => onChangeData("name", event.target.value)}
          maxLength={255}
          disabled={isNextLessonPresent || isNextLessonPresent}
        />
      </label>

      {fileUploaded.length > 0 && (
        <div className={clsx("flex flex-wrap gap-[8px]")}>
          {fileUploaded.map((file, index) => {
            return (
              <div
                key={index}
                className={clsx(
                  "py-[2px] px-1  font-inter-500 text-16-24 text-primary tracking-[0.2px] w-fit",
                  "bg-[#ECF3FF]",
                  "flex items-center gap-1"
                )}
              >
                <span>
                  <span className={"font-inter-500 font-16-24 text-primary"}>
                    {file.name}
                  </span>
                </span>
                <button
                  onClick={() => onRemoveUploadedFile(index)}
                  className={clsx({ hidden: isNextLessonPresent })}
                >
                  <Image src={IcX.src} alt={"IcX"} width={16} height={16} />
                </button>
              </div>
            );
          })}
          {/* {Object.keys(fileUploading).map((key) => {
            const file = fileUploading[key];
            if (file.progress === 100) return null;
            return (
              <div
                key={key}
                className={clsx("flex flex-col items-start p-[8px] w-full")}
              >
                <div>
                  <span className={"font-inter-500 font-16-24 text-primary"}>
                    {file.name}
                  </span>
                  <span className={"text-black ml-[8px]"}>
                    ({showFileSize(file.size || file.fileSize)})
                  </span>
                </div>
                <div className={"w-full flex items-center"}>
                  <div className={"flex-1"}>
                    <LinearProgress
                      variant="determinate"
                      value={file.progress}
                    />
                  </div>
                  <button
                    onClick={() => onRemoveFileUploading(key)}
                    className={"min-w-[24px]"}
                  >
                    <Image src={IcX.src} alt={"IcX"} width={16} height={16} />
                  </button>
                </div>
              </div>
            );
          })} */}
        </div>
      )}

      <div
        className={clsx({
          hidden: isNextLessonPresent || isNextLessonPresent,
        })}
      >
        <div className={clsx("flex items-center gap-[12px]")}>
          <div>
            <button
              className={clsx(
                "h-[40px] flex items-center gap-[8px]",
                "border-[2px] border-button-primary px-[16px] py-[8px]",
                "rounded-[4px]",
                "font-inter-500 text-16-24 text-button-primary tracking-[0.2px]"
              )}
              onClick={() => {
                const input = inputFile.current as HTMLInputElement;
                if (input) {
                  input.click();
                }
              }}
            >
              <Image src={UploadSimple.src} alt={""} width={24} height={24} />
              <span>{t("IDS_UPLOAD_LECTURE")}</span>
              <input
                ref={inputFile}
                type={"file"}
                className={"hidden"}
                accept="*"
                value={""}
                onChange={onImportFile}
                multiple={true}
              />
            </button>
          </div>
          <div
            className={clsx(
              "font-inter-400 flex-1 text-12-16 italic text-neutral-45 tracking-[0.2px] flex flex-col gap-[4px]"
            )}
          >
            <p>{t("IDS_SUPPORTED_FILE_FORMATS")}</p>
            <p>{t("IDS_MAX_TOTAL_SIZE_2GB_MATERIAL")}</p>
          </div>
        </div>
      </div>
      <div>
        <label className={"flex items-center gap-[4px]"}>
          <input
            type={"checkbox"}
            className={
              "w-[16px] h-[16px] border border-[#252EAE] disabled:cursor-not-allowed"
            }
            checked={data.isDownload}
            onChange={(event) =>
              onChangeData("isDownload", event.target.checked)
            }
            disabled={isNextLessonPresent}
          />
          <span
            className={
              "font-inter-400 text-14-20 text-neutral-45 tracking-[0.2px]"
            }
          >
            {t("IDS_ALLOW_DOWNLOAD_LECTURE")}
          </span>
        </label>
      </div>
      <div>
        <label className={"flex items-center gap-[4px]"}>
          <input
            type={"checkbox"}
            className={
              "w-[16px] h-[16px] border border-[#252EAE] disabled:cursor-not-allowed"
            }
            checked={data.enablePublishAt}
            onChange={(event) =>
              onChangeData("enablePublishAt", event.target.checked)
            }
            disabled={isPublished}
          />
          <span
            className={
              "font-inter-400 text-14-20 text-neutral-45 tracking-[0.2px]"
            }
          >
            {t("IDS_SET_LECTURE_DISPLAY_TIME")}
          </span>
        </label>
        <p
          className={
            "font-inter-400 text-14-20 text-neutral-45 tracking-[0.2px] mt-[4px] italic"
          }
        >
          {t("IDS_NO_DISPLAY_TIME")}
        </p>
        {data.enablePublishAt && (
          <>
            <p
              className={
                "font-inter-400 text-14-20 mt-[4px] text-neutral-45 mb-[8px]"
              }
            >
              {t("IDS_LECTURE_DISPLAY_DATETIME")}{" "}
              <span className={"text-red-error"}>&nbsp;*</span>
            </p>
            <div className={"flex gap-[12px]"}>
              <div className={"w-1/2"}>
                <MyDatePicker
                  fontSize="text-12-16"
                  value={
                    data.schedulePublishAt
                      ? new Date(data.schedulePublishAt)
                      : undefined
                  }
                  onChange={(date) => {
                    onChangeData("schedulePublishAt", date?.toISOString());
                  }}
                  position={"left"}
                  height={"h-[26px] md:h-[42px]"}
                  disabled={isPublished}
                />
              </div>
              <div className={"w-1/2"}>
                <TimePickerV2
                  data={time}
                  // setData={setTime}
                  onChangeTime={(_time) => {
                    onChangeData("hour", _time.hour);
                    onChangeData("minute", _time.minute);
                  }}
                  fontSizePlace="text-12-16"
                  disabled={isPublished}
                />
              </div>
            </div>
          </>
        )}
      </div>
      <div
        className={clsx("flex justify-end", {
          hidden: !fileUploaded || fileUploaded.length === 0,
        })}
      >
        <FilesPreview
          title={data.name || lessonTitle}
          btnTitle={t("IDS_PREVIEW_LECTURE")}
          files={fileUploaded}
        />
      </div>
    </div>
  );
};

export default LessonMasterial;
