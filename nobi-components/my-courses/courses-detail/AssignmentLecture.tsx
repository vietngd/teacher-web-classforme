import React, { useEffect, useState } from "react";
import Image from "next/image";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { useRouter } from "next/router";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import LessonMasterial from "@mfc/nobi-components/my-courses/courses-detail/lesson/LessonMasterial";
import LessonAssignment from "@mfc/nobi-components/my-courses/courses-detail/lesson/LessonAssignment";
import {
  getLessonDocumentDetail,
  updateLessonDocument,
} from "@mfc/helpers/api/my-courses";
import { setToast } from "@mfc/redux/slices/common";
import { useDispatch } from "react-redux";
import { daysOfWeekSorted } from "@mfc/helpers/constants/constants";
import moment from "moment/moment";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import RenderCoursesStatus from "./RenderCoursesStatus";
import RenderWorkingTime from "./RenderWorkingTime";
import dayjs from "dayjs";

const AssignmentLecture = ({
  lessonId,
  fetchData,
}: {
  lessonId: string;
  fetchData: () => void;
}) => {
  const router = useRouter();
  const t = useTranslations();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [detail, setDetail] = useState<any>();
  // bài giảng
  const [material, setMaterial] = useState<any>({
    name: "",
    isDownload: false,
    enablePublishAt: false,
    schedulePublishAt: "",
    hour: undefined,
    minute: undefined,
    files: [],
  });
  // bài tập
  const [assignment, setAssignment] = useState<any>({
    name: "",
    isDownload: false,
    enablePublishAt: true,
    schedulePublishAt: "",
    enableEndAt: true,
    endAt: "",
    publishHour: undefined,
    publishMinute: undefined,
    endHour: undefined,
    endMinute: undefined,
    files: [],
  });
  const [disabledDraft, setDisabledDraft] = useState<boolean>(false);
  const [disabledPublish, setDisabledPublish] = useState<boolean>(false);
  const [isMaterialPublished, setIsMaterialPublished] =
    useState<boolean>(false);
  const [isAssignmentPublish, setIsAssignmentPublish] =
    useState<boolean>(false);

  async function fetchLessonDetail(lessonId: string) {
    try {
      const res: any = await getLessonDocumentDetail(lessonId);
      if (res.data?.code === "success") {
        const data = res.data.data;
        setDetail(data);
        const _material = {
          ...data.material,
          name: data.material.name || data.title || "",
          isDownload: !!data.material.isDownload,
          files: data.material.materialFiles,
        };
        if (data.material.schedulePublishAt) {
          _material.enablePublishAt = true;
          _material.schedulePublishAt = new Date(
            data.material.schedulePublishAt
          ).toString();
          _material.hour = new Date(data.material.schedulePublishAt).getHours();
          _material.minute = new Date(
            data.material.schedulePublishAt
          ).getMinutes();
          // _material.valueTimeString = new Date(data.material.schedulePublishAt).getMinutes()
        } else {
          _material.enablePublishAt = false;
        }
        setMaterial(_material);
        const materialPublishTime =
          data.material.schedulePublishAt || data.workingFrom;
        setIsMaterialPublished(
          Array.isArray(data.material.materialFiles) &&
            data.material?.materialFiles.length > 0 &&
            data.material.status === "PUBLISHED" &&
            new Date().getTime() >= new Date(materialPublishTime).getTime()
        );

        const _assignment = {
          ...data.assignment,
          name: data.assignment.name || data.material.name || data.title || "",
          isDownload: !!data.assignment.isDownload,
          files: data.assignment.assignmentFiles,
        };
        if (data.assignment.schedulePublishAt) {
          const publishAt = new Date(data.assignment.schedulePublishAt);
          _assignment.enablePublishAt = true;
          _assignment.schedulePublishAt = publishAt.toString();
          _assignment.publishHour = publishAt.getHours();
          _assignment.publishMinute = publishAt.getMinutes();
        } else {
          _assignment.enablePublishAt = true;
          _assignment.schedulePublishAt = data.workingFrom ? new Date(data.workingFrom).toString() : new Date().toString();
          _assignment.publishHour = new Date(_assignment.schedulePublishAt).getHours();
          _assignment.publishMinute = new Date(_assignment.schedulePublishAt).getMinutes();
        }
        if (data.assignment.endAt) {
          const endAt = new Date(data.assignment.endAt);
          _assignment.enableEndAt = true;
          _assignment.endAt = endAt.toString();
          _assignment.endHour = endAt.getHours();
          _assignment.endMinute = endAt.getMinutes();
        } else {
          _assignment.enableEndAt = true;
          _assignment.endAt = data.workingFrom ? dayjs(data.workingFrom).add(7, "day").toDate().toString() : dayjs().add(7, "day").toDate().toString();
          _assignment.endHour = new Date(_assignment.endAt).getHours();
          _assignment.endMinute = new Date(_assignment.endAt).getMinutes();
        }

        setAssignment(_assignment);
        const assignmentPublishTime =
          data.assignment.schedulePublishAt ||
          data.material.schedulePublishAt ||
          data.workingFrom;
        setIsAssignmentPublish(
          Array.isArray(data.assignment?.assignmentFiles) &&
            data.assignment.assignmentFiles.length > 0 &&
            data.assignment.status === "PUBLISHED" &&
            new Date().getTime() >= new Date(assignmentPublishTime).getTime()
        );
      }
    } catch (err: any) {
      console.log("--err---", err);
    }
  }

  useEffect(() => {
    if (lessonId) {
      fetchLessonDetail(lessonId as string);
    }
  }, [lessonId]);

  useEffect(() => {
    setDisabledDraft(
      !(
        material.name?.trim() ||
        material.isDownload ||
        material.enablePublishAt ||
        material.files.length > 0 ||
        assignment.name ||
        assignment.isDownload ||
        assignment.enablePublishAt ||
        assignment.enableEndAt ||
        assignment.files.length > 0
      ) ||
        material?.status === "PUBLISHED" ||
        assignment?.status === "PUBLISHED" ||
        (material.enablePublishAt && !material.schedulePublishAt) ||
        (assignment.enablePublishAt && !assignment.schedulePublishAt) ||
        (assignment.enableEndAt && !assignment.endAt)
    );
    console.log("disabledDraft", disabledPublish);
    console.log("assignment", assignment);

    setDisabledPublish(
      !material.name?.trim() ||
      (material.enablePublishAt && !material.schedulePublishAt) ||
      !(assignment.enablePublishAt && assignment.schedulePublishAt) ||
      !(assignment.enableEndAt && assignment.endAt)
    );
  }, [material, assignment]);

  const onBack = () => {
    fetchLessonDetail(lessonId as string);
    fetchData();
  };

  const onChangeMasterial = (field: string, value: any) => {
    setMaterial((prevState: any) => ({ ...prevState, [field]: value }));
  };

  const onChangeAssignment = (field: string, value: any) => {
    setAssignment((prevState: any) => ({ ...prevState, [field]: value }));
  };

  const onSave = async (status: "DRAFT" | "PUBLISHED") => {
    try {
      setIsLoading(true);
      let materialData: any = {
        name: material.name,
        status: status,
        isDownload: material.isDownload,
        files: Array.isArray(material.files)
          ? material.files.map((item: any) => {
              const obj: any = {
                name: item.name,
                contentType: item.contentType || item.type,
                fileSize: item.fileSize || item.size,
                url: item.url,
              };
              if (item.id) {
                obj.id = item.id;
              }
              return obj;
            })
          : [],
      };
      if (material.enablePublishAt) {
        const publishAt = new Date(material.schedulePublishAt);
        publishAt.setHours(material.hour || 0);
        publishAt.setMinutes(material.minute || 0);
        materialData.schedulePublishAt = publishAt;
      } else {
        materialData.schedulePublishAt = null;
      }
      if (material.id) {
        materialData.id = material.id;
      }
      if (isMaterialPublished) {
        delete materialData.schedulePublishAt;
      }
      let assignmentData: any = {
        name: assignment.name,
        status: status,
        // isDownload: assignment.isDownload,
        isDownload: true,
        files: Array.isArray(assignment.files)
          ? assignment.files.map((item: any) => {
              const obj: any = {
                name: item.name,
                contentType: item.contentType || item.type,
                fileSize: item.fileSize || item.size,
                url: item.url,
              };
              if (item.id) {
                obj.id = item.id;
              }
              return obj;
            })
          : [],
      };
      const {
        publishHour,
        publishMinute,
        endHour,
        endMinute,
        enablePublishAt,
        enableEndAt,
      } = assignment;
      if (enablePublishAt) {
        const publishAt = new Date(
          assignment.schedulePublishAt || detail?.workingFrom
        );
        publishAt.setHours(publishHour || 0);
        publishAt.setMinutes(publishMinute || 0);
        assignmentData.schedulePublishAt = publishAt;
      } else {
        assignmentData.schedulePublishAt = null;
      }
      if (enableEndAt) {
        const endAt = new Date(
          assignment.endAt || dayjs(detail?.workingFrom).add(7, "day").toDate()
        );
        endAt.setHours(endHour || 0);
        endAt.setMinutes(endMinute || 0);
        assignmentData.endAt = endAt;
      } else {
        assignmentData.endAt = null;
      }
      if (assignment.id) {
        assignmentData.id = assignment.id;
      }
      if (isAssignmentPublish) {
        delete assignmentData.schedulePublishAt;
      }

      const bodyData: any = {
        lessonId: Number(lessonId),
        assignment: assignmentData,
        material: materialData,
      };
      if (detail.isStudentSubmit) {
        delete bodyData.assignment;
      }
      await updateLessonDocument(bodyData);
      await fetchLessonDetail(lessonId as string);
      dispatch(
        setToast({
          message:
            status === "DRAFT"
              ? t("IDS_SAVE_DRAFT_SUCCESS")
              : t("IDS_PUBLISH_SUCCESS"),
          type: "success",
          show: true,
        })
      );
      fetchData();
    } catch (err: any) {
      dispatch(
        setToast({
          message: err.message,
          type: "error",
          show: true,
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  const renderWorkingType = (type: "ONLINE" | "OFFLINE" | "SELF_STUDY") => {
    let classes = "",
      text = "";
    if (type === "ONLINE") {
      classes = "bg-[#DFF6E4] text-[#059341]";
      text = t("IDS_LEARN_ONLINE");
    }
    if (type === "OFFLINE") {
      classes = "bg-[#DDE9FF] text-[#2178FB]";
      text = t("IDS_LEARN_OFFLINE");
    }
    if (type === "SELF_STUDY") {
      classes = "bg-[#FFF6E9] text-[#FB9F21]";
      text = t("IDS_FELF_LEARN");
    }
    return (
      <span
        className={`font-inter-500 text-12-16 tracking-[0.2px] px-[8px] py-[2px] rounded-[4px] ${classes}`}
      >
        {text}
      </span>
    );
  };

  const renderWorkingTime = (workingFrom: Date, workingTo: Date) => {
    if (workingFrom && workingTo) {
      const daysOfWeek = daysOfWeekSorted[moment(workingTo).day()];
      return `(${moment(workingFrom).format("HH:mm")} - ${moment(
        workingTo
      ).format("HH:mm")} ${daysOfWeek}, ${moment(workingTo).format(
        "DD/MM/YYYY"
      )})`;
    }
    return "";
  };

  return (
    <div className="w-full bg-white rounded-lg p-4">
      <div className="flex flex-col md:flex-row items-start justify-between gap-[16px]">
        <div className={"flex flex-col gap-1 flex-1"}>
          <RenderCoursesStatus status={detail?.status} />
          <div className="flex items-center gap-2 text-left">
            <div
              title={detail?.title}
              className="text-24-32 text-black font-inter-700 line-clamp-2"
            >
              {detail?.title}
            </div>
          </div>
          <div className="text-16-24 text-black font-inter-500">
            <RenderWorkingTime
              workingFrom={detail?.workingFrom}
              workingTo={detail?.workingTo}
            />
          </div>
        </div>

        {!detail?.isNextLessonPresent && (
          <div className={"flex items-center gap-[8px]"}>
            <BasicButton
              size={"md"}
              color={"green"}
              variant={"outlined"}
              disabled={false}
              onClick={onBack}
              classes={
                "!border-[2px] !border-[#059341] !rounded-[4px] !bg-white"
              }
            >
              <span className={"font-inter-500 text-16-24 text-[#059341]"}>
                {t("IDS_CANCEL")}{" "}
              </span>
            </BasicButton>
            {detail?.material?.status !== "PUBLISHED" && (
              <BasicButton
                size={"md"}
                color={"green"}
                variant={"contained"}
                disabled={disabledDraft}
                onClick={() => onSave("DRAFT")}
                loading={isLoading}
              >
                {t("IDS_SAVE_DRAFT_2")}
              </BasicButton>
            )}

            <BasicButton
              size={"md"}
              color={"secondary"}
              variant={"contained"}
              disabled={disabledPublish}
              onClick={() => onSave("PUBLISHED")}
              loading={isLoading}
            >
              {detail?.assignment?.status === "PUBLISHED"
                ? t("IDS_UPDATE")
                : t("IDS_PUBLISH")}
            </BasicButton>
          </div>
        )}
      </div>

      {/*---Body---*/}
      <div className={" pt-6"}>
        {material && (
          <LessonMasterial
            lessonTitle={detail?.title}
            isPublished={isMaterialPublished}
            data={material}
            onChangeData={onChangeMasterial}
            isNextLessonPresent={detail?.isNextLessonPresent}
          />
        )}
      </div>
      <div className="pt-4">
        {assignment && (
          <LessonAssignment
            workingFrom={detail?.workingFrom}
            data={assignment}
            isPublished={isAssignmentPublish}
            onChangeData={onChangeAssignment}
            isStudentSubmited={detail?.isStudentSubmit}
            isNextLessonPresent={detail?.isNextLessonPresent}
          />
        )}
      </div>
    </div>
  );
};

export default AssignmentLecture;
