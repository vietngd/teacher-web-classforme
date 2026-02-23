import { useTranslations } from "next-intl";
import * as React from "react";

export interface IBadgeProps {
  type?: "WAITING_APPROVAL" | "SUCCESS" | "CANCEL";
}

export function Badge(props: IBadgeProps) {
  const t = useTranslations()
  const { type } = props;
  const text =
    type === "WAITING_APPROVAL"
      ? t("IDS_UNDER_APPROVAL")
      : type === "SUCCESS"
      ? t("IDS_SUCCESS")
      : type === "CANCEL"
      ? t("IDS_REJECTED")
      : "";
  const styleDiv =
    type === "WAITING_APPROVAL"
      ? "bg-semantic-EF text-semantic-10 "
      : type === "SUCCESS"
      ? "text-sec-3 bg-green-DF"
      : type === "CANCEL"
      ? "text-sec-7 bg-red-FE"
      : "";
  const styleDot =
    type === "WAITING_APPROVAL"
      ? "bg-semantic-10"
      : type === "SUCCESS"
      ? "bg-sec-3"
      : type === "CANCEL"
      ? "bg-sec-7"
      : "";
  return (
    <div
      className={`py-[2px] px-2 rounded  font-inter-500 text-14-20 flex items-center gap-2 ${styleDiv}`}
    >
      <div className={`w-2 h-2 rounded-full ${styleDot}`}></div>
      <span>{text}</span>
    </div>
  );
}
