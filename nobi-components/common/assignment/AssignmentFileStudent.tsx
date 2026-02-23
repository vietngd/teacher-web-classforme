import FileArrowUp from "@mfc/assests/icons/FileArrowUp.svg";
import { evaluateAssignment } from "@mfc/helpers/api/my-courses";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useHandleUploadAssignment } from "@mfc/nobi-hooks/account/useHandleUploadAssignment";
import { setToast } from "@mfc/redux/slices/common";
import birdCry from "@mfc/assests/images/BirdCry.svg";

import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

import File from "./File";
import {
  EXERCISE_STATUS,
  PATTERN_REGEX,
} from "@mfc/helpers/constants/constants";
import dayjs from "dayjs";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import StatusCell from "../table/StatusCell";

const AssignmentFileStudent = ({
  assigmentDetail,
  setUploadedFiles,
  uploadedFiles,
  dataStudent,
  fileRef,
  onRefreshData,
  submitedFiles,
  setSubmitedFiles,
}: any) => {
  console.log(assigmentDetail);

  const t = useTranslations();
  const router = useRouter();
  const [requestSubmit] = useHandleUploadAssignment();
  const [data, setData] = useState({
    comment: "",
    suggestion: "",
    mark: "",
  });

  const current = dayjs();
  const endAtPlusTwoDays = dayjs(assigmentDetail?.assignment?.endAt).add(
    2,
    "day"
  );
  const isLate2Day = endAtPlusTwoDays.isBefore(current, "day");

  const isLate = new Date(assigmentDetail?.endAt) < new Date();
  const isMarked = !(assigmentDetail?.studentAssignment?.score === null);

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const listFile = event?.target?.files || [];
    const newFiles =
      (await requestSubmit(listFile as any[], assigmentDetail?.id as string)) ||
      [];
    setUploadedFiles([
      ...uploadedFiles,
      ...newFiles.files,
      ...newFiles.images,
      ...newFiles.videos,
    ]);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };
  const dispatch = useDispatch();

  const handleSubmit = async () => {
    try {
      const payloadFile = [...uploadedFiles].map((item: any) => {
        return {
          id: item.id,
          name: item.name,
          url: item.url,
          fileSize: item.fileSize,
          contentType: item.contentType,
        };
      });
      const payload = {
        studentAssignmentId: assigmentDetail?.studentAssignment?.id as string,
        score: Number(data.mark),
        teacherComment: data.comment,
        teacherSuggestion: data.suggestion,
        suggestionFiles: payloadFile as any[],
      };
      await evaluateAssignment(payload);
      dispatch(
        setToast({
          message: t("IDS_SUCCESS"),
          type: "success",
          show: true,
        })
      );
      onRefreshData();
      setUploadedFiles([]);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t("IDS_ERROR_OCCURRED"),
          type: "error",
          show: true,
        })
      );
    }
  };

  const isFinishLate =
    assigmentDetail?.studentAssignment?.submitStatus === "FINISH_LATE";

  const disableButton = useMemo(() => {
    return !data["mark"];
  }, [data]);

  useEffect(() => {
    setData({
      comment: assigmentDetail?.studentAssignment?.teacherComment,
      suggestion: assigmentDetail?.studentAssignment?.teacherSuggestion,
      mark: assigmentDetail?.studentAssignment?.score,
    });
    console.log(
      "assigmentDetail",
      assigmentDetail?.studentAssignment?.submitStatus
    );
    setUploadedFiles(assigmentDetail?.studentAssignment?.suggestionFiles);
  }, [assigmentDetail?.studentAssignment]);

  if (isLate2Day && assigmentDetail?.assignment?.endAt && !isMarked) {
    return (
      <div className={`px-6 flex-1 flex flex-col  w-full flex flex-col gap-3`}>
        <div>
          <h1 className="text-16-24 font-inter-500 text-black">
            {assigmentDetail?.student?.name}
          </h1>
          <div className="flex items-center gap-1">
            <StatusCell status={dataStudent?.submissionStatus || ""} />
            {(dataStudent?.submissionStatus == EXERCISE_STATUS.SUBMITTED ||
              dataStudent?.submissionStatus == EXERCISE_STATUS.SUBMIT_LATE) && (
              <div className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
                {dayjs(dataStudent?.studentAssignment?.submitAt).format(
                  "HH:mm DD/MM/YYYY"
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex w-full flex-col  justify-between">
          <div className="flex gap-1 font-inter-500 text-16-20">
            {t("IDS_POINTS")} :{" "}
            <div className="text-[#EC3A39]">{t("IDS_NO_GRADES")}</div>
          </div>
          <div className="text-[#EC3A39] font-inter-700 text-16-20">
            {t("IDS_OVERDUE_GRADING")}{" "}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <Image
            src={birdCry.src}
            width={100}
            height={100}
            className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
            alt=""
          />
        </div>
        <div className="text-20-28 font-inter-700 text-center max-w-[288px]">
          {t("IDS_MISS_DEADLINE")}
        </div>
      </div>
    );
  }

  return (
    <div className={`px-6 flex-1 w-full flex flex-col gap-3`}>
      <div>
        <h1 className="text-16-24 font-inter-500 text-black">
          {assigmentDetail?.student?.name}
        </h1>
        <div className="flex items-center gap-1">
          <StatusCell status={dataStudent?.submissionStatus || ""} />
          {(dataStudent?.submissionStatus == EXERCISE_STATUS.SUBMITTED ||
            dataStudent?.submissionStatus == EXERCISE_STATUS.SUBMIT_LATE) && (
            <div className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
              {dayjs(dataStudent?.studentAssignment?.submitAt).format(
                "HH:mm DD/MM/YYYY"
              )}
            </div>
          )}
        </div>
      </div>
      <input
        type="file"
        className={"hidden"}
        onChange={(e) => handleImportFile(e)}
        ref={fileRef}
        multiple
      />
      <div
        className={`flex  ${!isLate ? "justify-between" : ""}  items-center`}
      >
        <div className="items-center gap-4 w-full">
          <p className="md:text-16-24 text-14-20 font-inter-500">
            {t("IDS_POINTS")}{" "}
            {!isLate2Day && <span className="text-[#EC3A39]">*</span>}: {""}
            {isMarked && isLate2Day && (
              <span className="text-secondaryV3 font-inter-500 md:font-inter-700 md:text-20-28">
                {assigmentDetail?.studentAssignment?.score || 0}%
              </span>
            )}
          </p>
          {!isLate2Day && (
            <input
              type="text"
              value={data.mark}
              onChange={(e) => {
                if (
                  e.target.value === "" ||
                  (PATTERN_REGEX.Number.test(e.target.value) &&
                    PATTERN_REGEX.From0To100.test(e.target.value))
                ) {
                  setData({ ...data, mark: e.target.value });
                }
              }}
              className="border-blue-200 focus:outline-none w-full h-10 border bg-blue-100 p-2"
            />
          )}
        </div>

        {isFinishLate && (
          <p className="text-14-20 text-right font-inter-700 text-[#EC3A39]">
            {t("IDS_LATE_SUBMISSION")}{" "}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        {(assigmentDetail?.studentAssignment?.teacherComment ||
          !isLate2Day) && (
          <p className="font-inter-500 md:text-16-24 text-14-20">
            {t("IDS_TEACHER_FEEDBACK")}{" "}
          </p>
        )}
        {isMarked && isLate2Day ? (
          <div className="overflow-hidden">
            <div className="z-0 two-line-text">
              <p className="font-inter-400 text-14-20 md:text-16-24 text-neutral-gray-2 z-0 overflow-hidden">
                {assigmentDetail?.studentAssignment?.teacherComment}
              </p>
            </div>
          </div>
        ) : (
          <textarea
            maxLength={255}
            rows={4}
            placeholder={t("IDS_ENTER_FEEDBACK_PLACEHOLDER")}
            value={data.comment}
            onChange={(e) => setData({ ...data, comment: e.target.value })}
            className={clsx(
              `border-blue-200 focus:outline-none md:text-16-24 bg-blue-100`,
              `text-14-20 font-inter-400 flex-1 md:px-4 md:py-2 px-2 py-1 rounded border resize-none`
            )}
          />
        )}
      </div>
      {/* <div className="flex flex-col gap-1">
        {(assigmentDetail?.studentAssignment?.teacherComment ||
          !isLate2Day) && (
          <p className="font-inter-500 md:text-16-24 text-14-20">
            {t("IDS_SUGGESTIONS")}{" "}
          </p>
        )}
        {isMarked && isLate2Day ? (
          <div className="overflow-hidden">
            <div className="z-0 two-line-text">
              <p className="font-inter-400 text-14-20 md:text-16-24 text-neutral-gray-2 z-0 overflow-hidden">
                {assigmentDetail?.studentAssignment?.teacherSuggestion}
              </p>
            </div>
          </div>
        ) : (
          <input
            placeholder={t("IDS_PLEASE_INPUT_SUGGESTION")}
            className={`border-blue-200 focus:outline-none md:text-16-24 bg-blue-100 text-14-20 font-inter-400 flex-1 md:px-4 md:py-2 px-2 py-1 rounded border`}
            value={data.suggestion}
            onChange={(e) => setData({ ...data, suggestion: e.target.value })}
          />
        )}
      </div> */}
      <div className="flex flex-col">
        {(assigmentDetail?.studentAssignment?.teacherComment ||
          !isLate2Day) && (
          <p className="font-inter-500 text-14-20 md:text-16-24 mb-2">
            {t("IDS_EXERCISE_FILE")}{" "}
          </p>
        )}
        {!uploadedFiles?.length && !isLate2Day && (
          <div
            onClick={(e) => {
              fileRef.current?.click();
            }}
            className="flex flex-col justify-center items-center px-2 py-3 rounded-lg border border-blue-200 bg-blue-100 gap-2 cursor-pointer"
          >
            <Image
              width={24}
              height={24}
              src={FileArrowUp.src}
              alt=""
              className={"w-[24px] h-[24px]"}
            />
            <p className="text-primary font-inter-500 text-14-20 text-center md:text-14-16">
              {t("IDS_FILE_SIZE_LIMIT_25MB")}
            </p>
          </div>
        )}
        {!isLate2Day &&
          uploadedFiles?.map((item: any, index: number) => {
            return (
              <File
                isFirstItem={index === 0}
                isLastItem={index === uploadedFiles?.length - 1}
                uploadedFiles={uploadedFiles}
                setUploadedFiles={setUploadedFiles}
                key={index}
                item={item}
                deleteEnable
              />
            );
          })}
        {isMarked &&
          isLate2Day &&
          submitedFiles?.map((item: any, index: number) => {
            return (
              <File
                uploadedFiles={uploadedFiles}
                setUploadedFiles={setUploadedFiles}
                submittedFiles={submitedFiles}
                setSubmittedFiles={setSubmitedFiles}
                key={index}
                item={item}
                downloadEnable
              />
            );
          })}
        {uploadedFiles?.length > 0 && !isLate2Day && (
          <div className="flex flex-col gap-2">
            <p className="font-inter-300 text-14-20 text-left italic text-neutral-gray-2 mt-2 ">
              {t("IDS_FILE_SIZE_LIMIT_25MB")}
            </p>
            <div className="">
              <div
                onClick={(e) => {
                  fileRef.current?.click();
                }}
                className="px-3 cursor-pointer inline-flex gap-1 py-2 border-2 border-primary rounded text-primary font-inter-500 md:text-14-20b "
              >
                <Image
                  src={FileArrowUp.src}
                  alt=""
                  width={24}
                  height={24}
                  className={"w-[24px] h-[24px]"}
                />
                <span className={"text-14-20"}>
                  {t("IDS_UPLOAD_ASSIGNMENT")}{" "}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
      {!isLate2Day && (
        <div className="flex flex-1 items-end justify-end">
          <ButtonCommon
            className="w-full"
            onClick={handleSubmit}
            size="l"
            title={t("IDS_SAVE")}
            disabled={disableButton}
            bgOnHover="#FD7D9E"
            buttonType={disableButton ? "gray" : "secondary"}
          />
        </div>
      )}
    </div>
  );
};

export default AssignmentFileStudent;
