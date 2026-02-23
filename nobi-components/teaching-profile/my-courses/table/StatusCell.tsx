import { MY_TEACHER_COURSES_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

type Props = {
  status: string;
};

const StatusCell = ({ status }: Props) => {
  const t = useTranslations();
  const statusContainer = () => {
    switch (status) {
      case MY_TEACHER_COURSES_STATUS.PUBLISHED:
        return (
          <div className=" inline-flex items-center bg-green-DF px-2 py-[2px] gap-2 rounded">
            <svg width="6.5" height="6.5" className="mt-[0.5px]">
              <circle cx="3" cy="3" r="3" fill="#059341" />
            </svg>
            <div className="text-12-16 md:text-14-20 text-sec-3">
              {t("IDS_APPROVED")}
            </div>
          </div>
        );
      case MY_TEACHER_COURSES_STATUS.WAITING_APPROVAL:
        return (
          <div className="inline-flex items-center bg-blue-ribbon-100 text-sec-2 text-12-16 md:text-14-20 px-2 py-[2px] gap-2 rounded">
            <svg width="6.5" height="6.5" className="mt-[0.5px]">
              <circle cx="3" cy="3" r="3" fill="#2178FB" />
            </svg>
            <div>{t("IDS_PENDING_APPROVAL")} </div>
          </div>
        );
      case MY_TEACHER_COURSES_STATUS.REJECTED:
        return (
          <div className="inline-flex items-center bg-red-FE text-sec-7 text-12-16 md:text-14-20 px-2 py-[2px] gap-2 rounded">
            <svg width="6.5" height="6.5" className="mt-[0.5px]">
              <circle cx="3" cy="3" r="3" fill="#F43434" />
            </svg>
            <div>{t("IDS_REJECTED")} </div>
          </div>
        );
      case MY_TEACHER_COURSES_STATUS.APPROVAL_IN_PROCESS:
        return (
          <div className="inline-flex items-center bg-semantic-EF text-semantic-10 text-12-16 md:text-14-20 px-2 py-[2px] gap-2 rounded">
            <svg width="6.5" height="6.5" className="mt-[0.5px]">
              <circle cx="3" cy="3" r="3" fill="#10B7DB" />
            </svg>
            <div>{t("IDS_UNDER_APPROVAL")} </div>
          </div>
        );
      case MY_TEACHER_COURSES_STATUS.DRAFT:
        return (
          <div className="inline-flex items-center bg-disabled text-black text-12-16 md:text-14-20 px-2 py-[2px] gap-2 rounded">
            <svg width="6.5" height="6.5" className="mt-[0.5px]">
              <circle cx="3" cy="3" r="3" fill="black" />
            </svg>
            <div>{t("IDS_DRAFT")} </div>
          </div>
        );
      default:
        return <div className="text-center">-</div>;
    }
  };

  return (
    <div className="w-full h-full font-inter-500">{statusContainer()}</div>
  );
};

export default StatusCell;
