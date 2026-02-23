import { MAX_COUNTER_OTP } from "@mfc/helpers/constants/constants";
import React from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface ResendOtpProps {
  countDown: number;
  counterSendOtp: number;
  handleResendOtp: Function;
}

const ResendOtp = ({ countDown, counterSendOtp, handleResendOtp }: ResendOtpProps) => {
  const t = useTranslations()
  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5 pt-1">
      <div className={"label w-[180px]"}></div>
      <div className="flex flex-col gap-3 md:gap-1">
        <p
          className={clsx(
            `${countDown > 0 || counterSendOtp > MAX_COUNTER_OTP ? "text-neutral-gray-2 cursor-not-allowed" : "text-primary cursor-pointer"}`,
            "text-14-20 font-inter-400 underline"
          )}
          onClick={() => {
            (countDown <= 0 && counterSendOtp <= MAX_COUNTER_OTP) && handleResendOtp()
          }}
        >
          {t('IDS_RESEND_OTP')}
        </p>
        <p className="text-14-20 italic font-inter-400">
          {`${t('IDS_REQUEST_NEW_OTP_AFTER')} ${countDown}s`}
        </p>
      </div>
    </div>
  );
};
export default ResendOtp;
