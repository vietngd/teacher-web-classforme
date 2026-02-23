import React from "react";
import { COURSES_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

interface Props {
  status: string;
}

const RenderCoursesStatus: React.FC<Props> = ({ status }) => {
  const t = useTranslations();
  switch (status) {
    case COURSES_STATUS.CANCELED:
      return (
        <span
          className={"font-inter-400 text-12-16 flex items-center gap-[8px]"}
        >
          <span
            className={"w-[6px] h-[6px] min-w-[6px] rounded-full bg-[#B0B0B0]"}
          />
          <span className="text-[#B0B0B0]">{t("IDS_CANCELLED")}</span>
        </span>
      );
    case COURSES_STATUS.FINISHED:
      return (
        <span
          className={"font-inter-400 text-12-16 flex items-center gap-[8px]"}
        >
          <span
            className={"w-[6px] h-[6px] min-w-[6px] rounded-full bg-[#059341]"}
          />
          <span className="text-[#059341]">{t("IDS_HELD")}</span>
        </span>
      );
    case COURSES_STATUS.UPCOMING:
      return (
        <span
          className={"font-inter-400 text-12-16 flex items-center gap-[8px]"}
        >
          <span
            className={"w-[6px] h-[6px] min-w-[6px] rounded-full bg-[#FD7D9E]"}
          />
          <span className="text-[#FD7D9E]">{t("IDS_NOT_HELD")} </span>
        </span>
      );
    case COURSES_STATUS.IN_PROGRESS:
      return (
        <span
          className={"font-inter-400 text-12-16 flex items-center gap-[8px]"}
        >
          <span
            className={"w-[6px] min-w-[6px] h-[6px] rounded-full bg-[#2178FB]"}
          />
          <span className="text-[#2178FB]">{t("IDS_ONGOING")}</span>
        </span>
      );
    default:
      return <>-</>;
  }
};

export default RenderCoursesStatus;
