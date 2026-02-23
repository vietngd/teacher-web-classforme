import { MY_TEACHER_REVIEWS_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

type Props = {
  status: string;
};

const StatusCell = ({ status }: Props) => {
  const t = useTranslations();
  const STATUS_STYLES = {
    [MY_TEACHER_REVIEWS_STATUS.PROCESSED]: {
      text: t("IDS_ADMIN_PROCESSED"),
      bgColor: "bg-[#DFF6E4] text-[#05B555]",
      color: "#05B555",
    },
    [MY_TEACHER_REVIEWS_STATUS.COMPLETED]: {
      text: t("IDS_ADMIN_COMPLETED"),
      bgColor: "bg-[#EEFCFF] text-[#10B7DB]",
      color: "#10B7DB",
    },
    [MY_TEACHER_REVIEWS_STATUS.NEW]: {
      text: t("IDS_ADMIN_PENDING"),
      bgColor: "bg-[#FEF1F1] text-[#EC3A39]",
      color: "#EC3A39",
    },
    // Các trạng thái khác
  };
  const renderStatus = () => {
    const statusStyle = STATUS_STYLES[status] || {
      text: "-",
      bgColor: "",
      color: "",
    };

    return (
      <div
        className={`inline-flex items-center whitespace-nowrap ${statusStyle.bgColor} px-2 py-1 gap-2 rounded`}
      >
        {/* <svg width="6.5" height="6.5" className="mt-[0.5px]">
          <circle cx="3" cy="3" r="3" fill={statusStyle.color} />
        </svg> */}
        <div className="text-12-16 font-inter-400">{statusStyle.text}</div>
      </div>
    );
  };

  return <div className="w-full h-full font-inter-500">{renderStatus()}</div>;
};

export default StatusCell;
