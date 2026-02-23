import { EXERCISE_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

type Props = {
  status: string;
};

const StatusCell = ({ status }: Props) => {
  const t = useTranslations();
  const getStatusConfig = () => {
    switch (status) {
      case EXERCISE_STATUS.FINISHED:
        return {
          label: "IDS_SUBMITTED", // Đã nộp bài
          bgColor: "bg-green-DF",
          textColor: "text-text-primary",
        };
      case EXERCISE_STATUS.SUBMITTED:
        return {
          label: "IDS_SUBMITTED", // Đã nộp bài
          bgColor: "bg-green-DF",
          textColor: "text-text-primary",
        };
      case EXERCISE_STATUS.SUBMIT_LATE:
        return {
          label: "IDS_SUBMIT_LATE", // Nộp muộn
          bgColor: "bg-[#FFF6E9]",
          textColor: "text-[#FB9F21]",
        };
      case EXERCISE_STATUS.UN_SUBMIT:
        return {
          label: "IDS_UN_SUBMIT", // Chưa nộp
          bgColor: "bg-[#DDE9FF]",
          textColor: "text-[#2178FB]",
        };
      case EXERCISE_STATUS.NOT_SUBMITTED:
        return {
          label: "IDS_NOT_SUBMITTED", // Không nộp
          bgColor: "bg-[#FEF1F1]",
          textColor: "text-[#F43434]",
        };
      default:
        return {
          label: "IDS_UN_SUBMIT",
          bgColor: "bg-[#DDE9FF]",
          textColor: "text-[#2178FB]",
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="flex">
      <div
        className={`
          inline-flex items-center justify-center
          px-3 py-1 rounded h-5
          text-12-16 font-inter-500
          ${statusConfig.bgColor} ${statusConfig.textColor}
        `}
      >
        {t(statusConfig.label)}
      </div>
    </div>
  );
};

export default StatusCell;
