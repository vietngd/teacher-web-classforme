import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

interface Props {
  noBg?: boolean;
}

const LayoutFooter: React.FC<Props> = ({ noBg }: Props) => {
  const renderTextColorClass = () => {
    if (noBg) return "text-black";
    return "text-white";
  };
  const t = useTranslations();
  return (
    <>
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="flex gap-2 lg:gap-5 items-center">
          <Link
            href="https://classforme.edu.vn/privacy-policy"
            rel="noreferrer"
            target="_blank"
          >
            <div
              className={`text-12-16 lg:text-14-20 tracking-[0.2px] font-inter-400 ${renderTextColorClass()}`}
            >
              {t("IDS_PRIVACY_POLICY")}
            </div>
          </Link>
          <div className={`w-[1px] h-full ${renderTextColorClass()}`}>|</div>
          <Link
            href="https://classforme.edu.vn/terms-of-use"
            rel="noreferrer"
            target="_blank"
          >
            <div
              className={`text-12-16 lg:text-14-20 tracking-[0.2px] font-inter-400 ${renderTextColorClass()}`}
            >
              {t("IDS_TERMS_CONDITIONS")}
            </div>
          </Link>
        </div>
        <div
          className={`text-12-16 lg:text-14-20 tracking-[0.2px] font-inter-400 text-center ${renderTextColorClass()}`}
        >
          {t("IDS_COPYRIGHT")}
        </div>
        <div
          className={`text-12-16 lg:text-14-20 tracking-[0.2px] font-inter-400 text-center ${renderTextColorClass()}`}
        >
          {t("IDS_BUSINESS_REGISTRATION_CERTIFICATE")}
        </div>
      </div>
    </>
  );
};

export default LayoutFooter;
