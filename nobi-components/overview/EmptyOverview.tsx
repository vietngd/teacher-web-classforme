import Image from "next/image";
import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import React from "react";
import { ButtonCommon } from "../common/button/Button";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

const EmptyOverview = () => {
  const t = useTranslations()
  const router = useRouter();
  return (
    <div className="h-full gap-3 flex items-center justify-center flex-col">
      <Image
        src={IcBirdMac.src}
        alt=""
        width={280}
        height={90}
        className="md:w-[156px] md:h-[160px] h-[100px] w-[98px]"
      />
      <div className="flex flex-col items-center">
        <p className="font-inter-700 text-16-24 md:text-20-28 hidden md:block">
          {t('IDS_NO_COURSES')}
        </p>
        <p className="font-inter-700 text-16-24 md:text-20-28 text-center">
          {t('IDS_CREATE_YOUR_OWN_COURSES')}
        </p>
      </div>
      <div>
        <ButtonCommon
          title={t('IDS_CREATE_COURSE')}
          size="mini"
          disabled={false}
          bgOnHover={"#059341"}
          buttonType={"primary"}
          onClick={() => {
            router.push("/account/teaching-profile/my-courses/add-new");
          }}
        />
      </div>
    </div>
  );
};
export default EmptyOverview;
