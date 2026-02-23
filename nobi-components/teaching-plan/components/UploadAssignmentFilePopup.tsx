import FileArrowUp from "@mfc/assests/icons/FileArrowUp.svg";
import { uploadLessonAssignment } from "@mfc/helpers/api/lesson";
import { isValidTimeFormat, timeHandle } from "@mfc/helpers/utils/calendar";
import { isEmpty } from "@mfc/helpers/utils/common";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { useHandleUploadAssignment } from "@mfc/nobi-hooks/account/useHandleUploadAssignment";
import { setToast } from "@mfc/redux/slices/common";
import clsx from "clsx";
import { format } from "date-fns";
import Image from "next/image";
import * as React from "react";
import { useDispatch } from "react-redux";
import AssignmentItem from "../../common/assignment/AssignmentItem";
import { ButtonCommon } from "../../common/button/Button";
import { MyDatePicker } from "../../common/input/MyDatePicker";
import { TimePicker } from "../../common/input/TimePicker";
import { checkFileType } from "@mfc/helpers/utils/validate";
import { EXCLUDED_TYPE_ASSIGNMENT, EXCLUDEDTYPE } from "@mfc/helpers/constants/constants";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

export interface ISetMaterialPublishTimePopupProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  assignment?: any;
  refetch: () => void;
  isNew: boolean;
  setIsNew: React.Dispatch<React.SetStateAction<boolean>>;
}

export function UploadAssignmentFilePopup(
  props: ISetMaterialPublishTimePopupProps
) {
  const t = useTranslations()
  const dispatch = useDispatch();
  const { setOpen, open, refetch, assignment, isNew, setIsNew } = props;
  const [data, setData] = React.useState<any>({
    name: assignment?.assignment?.name,
    date:
      assignment?.assignment?.endAt && new Date(assignment?.assignment?.endAt),
    valueTimeString: assignment?.assignment?.endAt
      ? format(new Date(assignment?.assignment?.endAt), "HH:mm")
      : "",
    hour:
      assignment?.assignment?.endAt &&
      new Date(assignment?.assignment?.endAt).getHours(),
    minute:
      assignment?.assignment?.endAt &&
      new Date(assignment?.assignment?.endAt).getMinutes(),
  });

  const [requestSubmit] = useHandleUploadAssignment();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = React.useState<any>([]);
  const [disableButton, setDisableButton] = React.useState<boolean>(true);
  const [submitedFiles, setSubmitedFiles] = React.useState<any[]>(
    assignment?.assignment?.files || []
  );

  React.useEffect(() => {
    if (isNew) {
      setDisableButton(true);
    } else {
      // Check if both uploadedFiles and submitedFiles arrays are empty
      const enableButton = (uploadedFiles?.length > 0 || submitedFiles?.length > 0) && data?.name?.trim() && data?.date && isValidTimeFormat(data.valueTimeString);
      setDisableButton(!enableButton);
    }
    return () => {
      setDisableButton(true);
    };
  }, [isNew, uploadedFiles, submitedFiles, data]);

  const handleSubmit = async () => {
    try {
      const isValid = isValidTimeFormat(data.valueTimeString);
      if (!isValid) {
        dispatch(
          setToast({
            message: t('IDS_INVALID_TIME_FORMAT'),
            type: "error",
            show: true,
          })
        );
        return;
      }
      const body = {
        ...data,
        startAt: timeHandle(data.date, data.hour | 0, data.minute | 0),
      };

      const x = [...uploadedFiles, ...submitedFiles].map((item) => {
        return {
          // id: item?.id,
          name: item.name,
          contentType: item.contentType,
          fileSize: item.fileSize,
          url: item.url,
          fileName: item.fileName,
        };
      });
      const res = await uploadLessonAssignment({
        lessonId: assignment?.id as string,
        assignment: {
          endAt: body?.startAt,
          name: body.name,
          files: x,
          id: assignment?.assignment?.id,
        },
      });

      dispatch(
        setToast({
          message: submitedFiles?.length ? t('IDS_EDIT_ASSIGNMENT_SUCCESS') : t('IDS_CREATE_ASSIGNMENT_SUCCESS'),
          type: "success",
          show: true,
        })
      );

      refetch();
      setOpen(false);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t('IDS_ERROR_OCCURRED'),
          type: "error",
          show: true,
        })
      );
    }
  };

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let listFiles = event?.target?.files || ([] as File[]);
    // let _listFile = await requestSubmit(listFile as any[]);
    let _listFiles = []
    for (const file of listFiles) {
      const isSupported = !checkFileType(file, EXCLUDED_TYPE_ASSIGNMENT);
      const validateFileSize = file.size < 25000000;
      if (!validateFileSize) {
        dispatch(
          setToast({
            message: t('IDS_MAX_SIZE_FILE_25MB'),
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
            message: t('IDS_INVALID_FILE_FORMAT'),
            type: "error",
            show: true,
          })
        );
      }
    }
    const newFiles = await requestSubmit(
      _listFiles as any[],
      assignment?.id as string
    );
    setUploadedFiles([
      ...uploadedFiles,
      ...newFiles.files,
      ...newFiles.images,
      ...newFiles.videos,
    ]);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
    setIsNew(false);
  };
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setOpen(false);
      }}
      gap="gap-4"
      noBg
      open={open}
      titleCustom={
        <p className="text-primary text-center font-inter-700 md:text-24-32">
          {!submitedFiles?.length
            ? t('IDS_CREATE_ASSIGNMENT_CONTENT')
            : t('IDS_EDIT_ASSIGNMENT')}
        </p>
      }
      footer={
        <div className="flex flex-row gap-3 justify-center items-center">
          <div className="">
            <ButtonCommon
              bgOnHover="#049342"
              onClick={() => setOpen(false)}
              size="l"
              buttonType="primary"
              title={t('IDS_CANCEL')}
              disabled={false}
            />
          </div>
          <div className="">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={handleSubmit}
              size="l"
              buttonType={disableButton ? "gray" : "secondary"}
              title={!submitedFiles?.length ? t('IDS_CREATE_ASSIGNMENT') : t('IDS_SAVE')}
              disabled={disableButton}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-4 w-full">
        <input
          type="file"
          className="hidden"
          onChange={(e) => handleImportFile(e)}
          ref={fileRef}
          multiple
        />
        <p className="md:text-20-28 text-left font-inter-700 text-secondaryV3 text-12-16 ">
          {assignment?.title}
        </p>
        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col md:gap-2 gap-1">
            <p className="md:text-16-24 text-12-16 font-inter-500">
              {t('IDS_ASSIGNMENT_TITLE')}
              <span className="ml-1 text-[#EC3A39]">*</span>
            </p>
            <input
              maxLength={60}
              className="border-blue-200 border text-12-16 md:text-16-24 font-inter-400 flex-1 px-2 py-1 bg-blue-100 md:px-4 md:py-2 rounded focus:outline-none"
              type="text"
              placeholder={t('IDS_ENTER_TITLE')}
              value={data?.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              onBlur={() => setData({ ...data, name: data?.name?.trim() })}
            />
          </div>
          <div className="grid grid-cols-2 gap-[0.5rem] md:gap-3 ">
            <div className="flex flex-col md:gap-2 gap-1">
              <p className="md:text-16-24 text-12-16 font-inter-500">
                {t('IDS_DEADLINE')}
                <span className="ml-1 text-[#EC3A39]">*</span>
              </p>
              <MyDatePicker
                position={"left"}
                fontSize="text-12-16"
                height={"h-[26px] md:h-[42px]"}
                onChange={(date) => {
                  setData({
                    ...data,
                    date: date,
                  });
                }}
                value={data.date}
              />
            </div>
            <TimePicker
              placeholder={t('IDS_SELECT_HOURS')}
              data={data}
              setData={setData}
              fontSizePlace="text-12-16"
              label={
                <p className="md:text-16-24 text-12-16 font-inter-500 opacity-0">
                  {t('IDS_TIME')}
                  <span className="ml-1 text-[#EC3A39]">*</span>
                </p>
              }
            />
          </div>
        </div>
        {isEmpty(submitedFiles) ? (
          <div
            className={clsx(
              isEmpty(uploadedFiles) ? "gap-2" : "gap-4",
              "flex flex-col"
            )}
          >
            {submitedFiles?.length ? null : (
              <p className="font-inter-700 md:text-16-24 text-12-16">
                {t('IDS_ASSIGNMENT_CONTENT')}
                <span className="ml-1 text-[#EC3A39]">*</span>
              </p>
            )}
            {/*-----------------UI khi chưa upload file-------------------*/}
            {!submitedFiles?.length && !uploadedFiles?.length ? (
              <div className={"w-full flex flex-col gap-4"}>
                <div
                  onClick={(e) => {
                    fileRef.current?.click();
                  }}
                  className="rounded-lg cursor-pointer flex w-full justify-center items-center flex-col border-dashed border px-2 py-4 md:py- border-[#6D6D6D] gap-2"
                >
                  <Image
                    width={56}
                    height={56}
                    src={FileArrowUp.src}
                    alt=""
                    className={"w-[32px] h-[32px] md:w-[56px] md:h-[56px]"}
                  />
                  <p className="text-primary font-inter-500 text-12-16 md:text-14-16">
                    {t('IDS_SELECT_UPLOAD_ASSIGNMENT')}
                  </p>
                </div>
                <p className="text-12-16 md:text-16-24 text-left italic text-neutral-gray-2 font-inter-400">
                  {t('IDS_PLEASE_SELECT_FILE_MAX_25MB')}
                </p>
              </div>
            ) : (
              <></>
            )}

            {/*-----------------UI khi upload file nhưng chưa submit lan dau-------------------*/}
            {uploadedFiles?.length && !submitedFiles?.length ? (
              <div className={"flex flex-col gap-4"}>
                <div className="flex flex-col max-h-[270px] md:max-h-[360px] overflow-y-auto popup-scrollbar">
                  {uploadedFiles.length ? (
                    uploadedFiles?.map((item: any, index: number) => {
                      const isLastItem = index === uploadedFiles?.length - 1;
                      return (
                        <div key={index}>
                          <AssignmentItem
                            assignment={assignment}
                            setSubmitedFiles={setSubmitedFiles}
                            submitedFiles={submitedFiles}
                            setUploadedFiles={setUploadedFiles}
                            uploadedFiles={uploadedFiles}
                            key={index}
                            item={item}
                            refetch={refetch}
                            setIsNew={setIsNew}
                            downloadable={false}
                            isLastItem={isLastItem}
                          />
                          {!isLastItem ? (
                            <div
                              className={"border-b-[0.5px] border-gray-1 my-2"}
                            ></div>
                          ) : null}
                        </div>
                      );
                    })
                  ) : (
                    <></>
                  )}
                </div>
                <div className={"flex flex-col gap-2"}>
                  <div className="">
                    <div
                      onClick={(e) => {
                        fileRef.current?.click();
                      }}
                      className="px-3 py-2 items-center cursor-pointer inline-flex gap-1 border-2 border-primary rounded text-primary font-inter-500 text-14-20"
                    >
                      <Image
                        src={FileArrowUp.src}
                        alt=""
                        width={24}
                        height={24}
                      />
                      <span>{t('IDS_UPLOAD_ASSIGNMENT')}</span>
                    </div>
                  </div>

                  <p className="text-12-16 md:text-16-24 text-left italic text-neutral-gray-2 font-inter-400">
                    {t('IDS_PLEASE_SELECT_FILE_MAX_25MB')}
                  </p>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
        ) : null}

        {/*-----------------UI khi đã có upload file-------------------*/}
        {submitedFiles?.length ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border flex flex-col gap-2 md:gap-4 py-2 md:py-4">
              <p className="font-inter-700 text-12-16 md:text-16-24 md:px-3 px-2">
                {t('IDS_ASSIGNMENT_UPLOADED')}
              </p>
              <div className="flex flex-col max-h-[270px] md:max-h-[360px] overflow-y-auto popup-scrollbar md:px-3 px-2">
                {submitedFiles?.map((ex: any, index: number) => {
                  const isLastItem = index === submitedFiles?.length - 1;
                  return (
                    <div key={index}>
                      <AssignmentItem
                        isSubmittedFile
                        assignment={assignment}
                        setSubmitedFiles={setSubmitedFiles}
                        submitedFiles={submitedFiles}
                        setUploadedFiles={setUploadedFiles}
                        uploadedFiles={uploadedFiles}
                        key={index}
                        item={ex}
                        refetch={refetch}
                        setIsNew={setIsNew}
                        isLastItem={isLastItem}
                      />
                      {!isLastItem ? (
                        <div
                          className={"border-b-[0.5px] border-gray-1 my-2"}
                        ></div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-lg border flex flex-col gap-2 md:gap-4 py-2 md:py-4">
              <p className="font-inter-700 text-12-16 md:text-16-24 md:px-3 px-2">
                {t('IDS_ASSIGNMENT_ADDITIONAL')}
              </p>
              <div className="flex flex-col max-h-[270px] md:max-h-[360px] overflow-y-auto popup-scrollbar md:px-3 px-2">
                {uploadedFiles?.length ? (
                  <>
                    {uploadedFiles?.map((item: any, index: number) => {
                      const isLastItem = index === uploadedFiles?.length - 1;
                      return (
                        <div key={index}>
                          <AssignmentItem
                            assignment={assignment}
                            setSubmitedFiles={setSubmitedFiles}
                            submitedFiles={submitedFiles}
                            setUploadedFiles={setUploadedFiles}
                            uploadedFiles={uploadedFiles}
                            key={index}
                            item={item}
                            refetch={refetch}
                            downloadable={false}
                            setIsNew={setIsNew}
                            isLastItem={isLastItem}
                          />
                          {!isLastItem ? (
                            <div
                              className={"border-b-[0.5px] border-gray-1 my-2"}
                            ></div>
                          ) : null}
                        </div>
                      );
                    })}
                    <div className={"flex flex-col gap-2"}>
                      <div>
                        <div
                          onClick={(e) => {
                            fileRef.current?.click();
                          }}
                          className="px-3 py-2 cursor-pointer items-center inline-flex gap-1 border-2 border-primary rounded text-primary font-inter-500 text-14-20 mt-4"
                        >
                          <Image
                            src={FileArrowUp.src}
                            alt=""
                            width={24}
                            height={24}
                          />
                          <span>{t('IDS_UPLOAD_ASSIGNMENT')}</span>
                        </div>
                      </div>
                      <p className="text-12-16 md:text-16-24 text-left italic text-neutral-gray-2 font-inter-400">
                        {t('IDS_PLEASE_SELECT_FILE_MAX_25MB')}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className={"w-full flex flex-col gap-2 md:gap-4"}>
                    <div
                      onClick={(e) => {
                        fileRef.current?.click();
                      }}
                      className="rounded-lg cursor-pointer flex w-full justify-center items-center flex-col border-dashed border px-2 py-4 md:py-3 border-[#6D6D6D] gap-2"
                    >
                      <Image
                        width={56}
                        height={56}
                        src={FileArrowUp.src}
                        alt=""
                        className={"w-[32px] h-[32px] md:w-[56px] md:h-[56px]"}
                      />
                      <p className="text-primary font-inter-500 text-12-16 md:text-14-16">
                        {t('IDS_SELECT_UPLOAD_ASSIGNMENT')}
                      </p>
                    </div>
                    <p className="text-12-16 md:text-16-24 text-left italic text-neutral-gray-2 font-inter-400">
                      {t('IDS_PLEASE_SELECT_FILE_MAX_25MB')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </DialogCommon>
  );
}
