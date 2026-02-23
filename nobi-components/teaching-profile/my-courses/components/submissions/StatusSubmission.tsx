import React from "react";
import { SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

interface Props {
  status: string
}

export const StatusSubmission = ({ status }: Props) => {
  const t = useTranslations();
  const renderStatus = () => {
    let statusText: string = ''
    let color: string = '';
    let bgColor: string = '';
    if (status === SUBMISSION_STATUS.WAITING_APPROVAL || status === SUBMISSION_STATUS.PENDING) {
      statusText = t("IDS_PENDING_APPROVAL")
      color = "#2178FB"
      bgColor = "#DDE9FF"
    }
    if (status === SUBMISSION_STATUS.ACCEPTED || status === SUBMISSION_STATUS.PUBLISHED) {
      statusText = t("IDS_APPROVED")
      color = "#059341"
      bgColor = "#DFF6E4"
    }
    if (status === SUBMISSION_STATUS.DECLINED || status === SUBMISSION_STATUS.REJECTED) {
      statusText = t("IDS_REJECTED")
      color = "#F43434"
      bgColor = "#FEF1F1"
    }
    if (status === SUBMISSION_STATUS.CANCELED) {
      statusText = t("IDS_CANCELLED")
      color = "#000"
      bgColor = "#f5f5f5"
    }
    if (status === SUBMISSION_STATUS.APPROVAL_IN_PROCESS) {
      statusText = t("IDS_UNDER_APPROVAL")
      color = "#10B7DB"
      bgColor = "#EEFCFF"
    }
    if (status === SUBMISSION_STATUS.DRAFT) {
      statusText = t("IDS_DRAFT")
      color = "#000000"
      bgColor = "#F5F5F5"
    }

    return (
      <div className="flex items-center justify-center px-2 py-[2px] rounded-[4px] gap-2" style={{ background: bgColor }}>
        <div className={"w-[6px] h-[6px] rounded-3xl"} style={{ background: color }}></div>
        <span className="text-12-16 lg:text-14-20 font-inter-500 tracking-[0.2px] whitespace-nowrap" style={{ color: color }}>{statusText}</span>
      </div>
    )
  }
  return renderStatus()
};
