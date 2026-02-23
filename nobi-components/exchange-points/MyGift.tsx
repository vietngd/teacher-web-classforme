import React, { useEffect, useState } from "react";
import { ButtonCommon } from "../common/button/Button";
import { useTranslations } from "next-intl";

let cancelToken: any;

const MyGift = () => {
  const t = useTranslations();
  return (
    <div className="w-full h-full">
      {t("IDS_MY_GIFT")}
    </div>
  );
};

export default MyGift;
