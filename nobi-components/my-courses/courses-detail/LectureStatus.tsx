import dayjs from "dayjs";
import { useTranslations } from "next-intl";

const LectureStatus = ({
  lesson,
  showTime,
}: {
  lesson: any;
  showTime?: boolean;
}) => {
  const t = useTranslations();
  const getStatus = () => {
    const material = lesson.material;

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
      {showTime && lesson?.material?.schedulePublishAt && (
        <div className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
          {dayjs(lesson?.material?.schedulePublishAt).format(
            "HH:mm DD/MM/YYYY"
          )}
        </div>
      )}
    </div>
  );
};
const AssignmentStatus = ({
  assignment,
  showTime = false,
}: {
  assignment: any;
  showTime?: boolean;
}) => {
  const t = useTranslations();
  const getStatus = () => {
    if (!assignment?.files || assignment.files.length === 0) {
      return {
        label: "IDS_NOT_UPLOADED",
        bgColor: "bg-[#FFF6E9]",
        textColor: "text-[#FB9F21]",
      };
    }

    // Nháp - có file và status DRAFT
    if (assignment.status === "DRAFT") {
      return {
        label: "IDS_SAVE_DRAFT_2",
        bgColor: "bg-[#F5F5F5]",
        textColor: "text-black",
      };
    }

    // Đã published nhưng chưa đến thời gian hiển thị
    if (
      assignment.status === "PUBLISHED" &&
      assignment.schedulePublishAt &&
      new Date(assignment.schedulePublishAt) > new Date()
    ) {
      return {
        label: "IDS_NOT_DISPLAYED",
        bgColor: "bg-[#DDE9FF]",
        textColor: "text-[#2178FB]",
      };
    }

    // Đã hiển thị
    if (
      assignment.status === "PUBLISHED" &&
      (!assignment.schedulePublishAt ||
        new Date(assignment.schedulePublishAt) <= new Date())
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
      {showTime && assignment?.schedulePublishAt && (
        <div className="text-12-16 italic font-inter-400 text-[#6D6D6D]">
          {dayjs(assignment?.schedulePublishAt).format("HH:mm DD/MM/YYYY")}
        </div>
      )}
    </div>
  );
};

const ReportStatus = ({ lesson }: { lesson: any }) => {
  const t = useTranslations();
  const report = lesson?.report;
  const getStatus = () => {
    if (report?.status === "PUBLISHED" || report?.status === "DRAFT") {
      return {
        label: "IDS_COMPLETED",
        bgColor: "bg-green-DF",
        textColor: "text-text-primary",
      };
    }
    return {
      label: "IDS_NOT_COMPLETED",
      bgColor: "bg-[#FFF6E9]",
      textColor: "text-[#FB9F21]",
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

export { AssignmentStatus, LectureStatus, ReportStatus };
