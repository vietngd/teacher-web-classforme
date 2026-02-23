import FileArrowUp from "@mfc/assests/icons/FileArrowUp.svg";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { useHandleUploadAssignment } from "@mfc/nobi-hooks/account/useHandleUploadAssignment";
import { setToast } from "@mfc/redux/slices/common";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import AssignmentItem from "../../common/assignment/AssignmentItem";
import { ButtonCommon } from "../../common/button/Button";
import { uploadLessonMaterial } from "@mfc/helpers/api/lesson";
import * as React from "react";
import { useTranslations } from "next-intl";

const UploadMaterialFilePopup = (props: {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  assignment: any;
  setAssignment: React.Dispatch<React.SetStateAction<any>>;
  refetch: () => void;
}) => {
  const t = useTranslations()
  const dispatch = useDispatch();
  const { open, setOpen, assignment, setAssignment, refetch } = props;
  const [requestSubmit] = useHandleUploadAssignment();
  const [uploadedFiles, setUploadedFiles] = useState<any>([]);
  const [submitedFiles, setSubmitedFiles] = useState<any[]>(
    assignment?.materials || []
  );
  const fileRef = useRef<HTMLInputElement>(null);
  const [disableButton, setDisableButton] = useState<boolean>(true);
  const [isNew, setIsNew] = useState<boolean>(true);
  useEffect(() => {
    if (isNew) {
      setDisableButton(true);
    } else {
      // Check if both uploadedFiles and submitedFiles arrays are empty
      const hasFiles = uploadedFiles?.length > 0 || submitedFiles?.length > 0;
      setDisableButton(!hasFiles);
    }
  }, [isNew, uploadedFiles, submitedFiles]);

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const listFile = event?.target?.files || [];
    const newFiles = await requestSubmit(
      listFile as any[],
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

  const router = useRouter();
  const handleUploadFile = async () => {
    if (!Array.isArray(submitedFiles)) {
      console.error("submitedFiles is not an array. Check the data type.");
      // Handle the error or return as needed
    }

    const submittedFileList = submitedFiles || []; // Ensure it is an array
    const payload = [...uploadedFiles, ...submittedFileList].map((item) => ({
      name: item?.name,
      contentType: item?.contentType,
      fileSize: Number(item?.fileSize),
      url: item?.url,
    }));
    const res = await uploadLessonMaterial({
      lessonId: assignment?.id,
      materials: payload,
      id: assignment?.assignment?.id,
    });
    setOpen(false);
    dispatch(
      setToast({
        message: submittedFileList?.length ? t('IDS_EDIT_LESSON_SUCCESS') : t('IDS_ADD_LESSON_SUCCESS'),
        type: "success",
        show: true,
      })
    );
    refetch();
    // window.location.reload();
  };
  const deadline = new Date(assignment?.endAt || new Date().toISOString());
  const now = new Date();
  const deadline24hBefore = new Date(deadline);
  deadline24hBefore.setDate(deadline.getDate() - 1);
  const deadline24hAfter = new Date(deadline);
  deadline24hAfter.setDate(deadline.getDate() + 1);
  const isLate = now > new Date(deadline);
  const isLateBefore24h = now > deadline24hBefore && !isLate;
  const isLateAfter24h = now > deadline24hAfter;
  const score = assignment?.studentAssignment?.score || 0;
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setOpen(false);
      }}
      noBg
      gap="gap-4"
      open={open}
      titleCustom={
        isLateAfter24h || score ? (
          <p className="text-primary font-inter-700 text-16-24 md:text-24-32 text-center">
            {t('IDS_ASSIGNMENTS')}
          </p>
        ) : (
          <p className="text-primary font-inter-700 text-16-24 md:text-24-32 text-center">
            {!submitedFiles?.length
              ? t('IDS_CREATE_CONTENT_LESSON')
              : t('IDS_EDIT_LESSON')}
          </p>
        )
      }
      footer={
        <div className={"flex flex-col gap-4"}>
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
                onClick={handleUploadFile}
                size="l"
                buttonType={disableButton ? "gray" : "secondary"}
                title={submitedFiles?.length ? t('IDS_SAVE') : t('IDS_UPLOAD_FILE')}
                disabled={disableButton}
              />
            </div>
          </div>
          {isLate && (
            <p className="font-inter-400 text-12-16 md:text-16-24 italic text-red-error">
              {t('IDS_LATE_SUBMISSION_DES')}
            </p>
          )}
        </div>
      }
    >
      <input
        type="file"
        className="hidden"
        onChange={(e) => handleImportFile(e)}
        ref={fileRef}
        multiple
      />
      {isLateAfter24h || score ? (
        <>
          <div className="w-full flex flex-col items-center">
            <div className="flex flex-col w-full">
              <p className="font-inter-700 pb-4 text-12-16 md:text-20-28 text-secondaryV3">
                {t('IDS_ASSIGNMENTS')}: {assignment?.name}
              </p>
              <p className="font-inter-700 text-12-16 md:text-16-24">
                {t('IDS_SUBMITTED_ASSIGNMENTS')}
              </p>
              <div className="flex flex-col max-h-[360px] overflow-y-auto popup-scrollbar">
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
                        deleteable={false}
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
          </div>
        </>
      ) : (
        <>
          {/* <div className="w-full flex flex-col items-center"> */}
          <div className="flex flex-col w-full">
            <p className="font-inter-700 text-12-16 md:text-20-28 text-secondaryV3 mb-4">
              {assignment?.title}
            </p>

            {/*-----------------Init Popup------------------------------*/}
            <div className={"flex flex-col gap-2"}>
              {!submitedFiles?.length && (
                <p className="font-inter-700 md:text-16-24 text-14-20">
                  {t('IDS_CONTENT_LESSON')}
                  <span className=" text-[#EC3A39] text-16-24 ml-1">*</span>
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
                      {t('IDS_SELECT_UPLOAD_FILE_LESSON')}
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
                  <div className="flex flex-col max-h-[360px] overflow-y-auto popup-scrollbar">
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
                              <div className="border-b-[0.5px] border-gray-1 my-2" />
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
                        className="px-3 py-2 cursor-pointer inline-flex gap-1 border-2 border-primary rounded text-primary font-inter-500 text-14-20"
                      >
                        <Image
                          src={FileArrowUp.src}
                          alt=""
                          width={24}
                          height={24}
                        />
                        <span>{t('IDS_DOWNLOAD_LECTURE_FILE')}</span>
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

            {/*-----------------UI khi đã có upload file-------------------*/}
            {submitedFiles?.length ? (
              <div className="flex flex-col gap-4">
                <div className="rounded-lg border flex flex-col gap-2 md:gap-4 py-2 md:py-4">
                  <p className="font-inter-700 text-12-16 md:text-16-24  md:px-3 px-2">
                    {t('IDS_LECTURE_UPLOADED')}
                  </p>
                  <div className="flex flex-col max-h-[360px] overflow-y-auto popup-scrollbar md:px-3 px-2">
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
                    {t('IDS_SUPPLEMENT_LECTURE')}
                  </p>
                  <div className="flex flex-col max-h-[360px] overflow-y-auto popup-scrollbar md:px-3 px-2">
                    {uploadedFiles?.length ? (
                      <div className={"flex flex-col gap-4"}>
                        <div>
                          {uploadedFiles?.map((item: any, index: number) => {
                            const isLastItem =
                              index === uploadedFiles?.length - 1;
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
                                  <div className="border-b-[0.5px] border-gray-1 my-2" />
                                ) : null}
                              </div>
                            );
                          })}
                        </div>

                        {/*Action tải bài giảng lên*/}
                        <div className={"flex flex-col gap-2"}>
                          <div>
                            <div
                              onClick={(e) => {
                                fileRef.current?.click();
                              }}
                              className="px-3 py-2 cursor-pointer inline-flex gap-1 border-2 border-primary rounded text-primary font-inter-500 text-14-20 "
                            >
                              <Image
                                src={FileArrowUp.src}
                                alt=""
                                width={24}
                                height={24}
                              />
                              <span>{t('IDS_DOWNLOAD_LECTURE_FILE')}</span>
                            </div>
                          </div>
                          <p className="text-12-16 md:text-16-24 text-left italic text-neutral-gray-2 font-inter-400">
                            {t('IDS_PLEASE_SELECT_FILE_MAX_25MB')}
                          </p>
                        </div>
                      </div>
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
                            className={
                              "w-[32px] h-[32px] md:w-[56px] md:h-[56px]"
                            }
                          />
                          <p className="text-primary font-inter-500 text-12-16 md:text-14-16">
                            {t('IDS_SELECT_UPLOAD_LECTURE')}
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
          {/* </div> */}
        </>
      )}
    </DialogCommon>
  );
};
export default UploadMaterialFilePopup;
