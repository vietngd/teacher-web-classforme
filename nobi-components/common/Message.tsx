import { SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import * as React from "react";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import { Icon } from "@mui/material";
import Image from "next/image";
import { FeedBack } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/feedBack";
import { useTranslations } from "next-intl";

export interface IBadgeProps {
  type: any;
  text?: string;
  padding?: string,
}

export function Message(props: IBadgeProps) {
  const { type, text, padding } = props;
  const t = useTranslations()

  if (type === SUBMISSION_STATUS.APPROVAL_IN_PROCESS) {
    return (
      <div className={`rounded-lg font-inter-500 text-14-20 lg:text-16-24 border p-4 ${padding} flex flex-col gap-2 text-semantic-10 border-semantic-10`}>
        {text && type === SUBMISSION_STATUS.APPROVAL_IN_PROCESS && text}
      </div>
    )
  }

  return (
    <>
      {
        text ?
          <div className={`p-4 border border-[#F43434] rounded-lg ${padding}`}>
            <FeedBack title={t("IDS_FEEDBACK_FROM_CLASS_FOR_ME")}>
              <span className={"text-14-20 font-inter-400"}>{text}</span>
            </FeedBack>
          </div>
          : null
      }
    </>
  );
}

// Class for me đang xét duyệt hồ sơ nên bạn không thể chỉnh sửa trong khoảng
// thời gian này. Chúng tôi sẽ thông báo cho bạn ngay khi có kết quả xét
// duyệt.
