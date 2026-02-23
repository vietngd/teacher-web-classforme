import Image from "next/image";
import React from "react";
import OrderEmptyIcon from "@mfc/assests/icons/ic_order_empty.svg";
import { useTranslations } from "next-intl";

const EmptySearchCourses = () => {
  const t = useTranslations();
  return (
    <div className="w-full h-full px-5 py-[62px] md:px-20 md:py-[72px] gap-6 flex flex-col items-center justify-center">
      <Image
        src={OrderEmptyIcon.src}
        width={0}
        height={0}
        alt=""
        className="w-[100px] h-[100px] md:w-[160px] md:h-[160px]"
      />
      <div className="text-14-20 md:text-20-28 font-inter-500">
        {t("IDS_NO_RESULTS_FOUND")}
      </div>
    </div>
  );
};

export default EmptySearchCourses;
