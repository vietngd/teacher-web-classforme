import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import Image from "next/image";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import React from "react";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

interface EmptyCoursesProps {
  title: string;
  className?: string;
  content?: string;
  action?: boolean;
}

const EmptyCourses = ({
  title,
  content,
  className = "flex",
  action = false,
}: EmptyCoursesProps) => {
  const router = useRouter();
  const t = useTranslations()
  return (
    <div
      className={`${className} md:flex-1 flex-col justify-center items-center md:px-[80px] md:py-[72px] gap-3 h-full md:h-auto`}
    >
      <Image
        src={IcBirdMac.src}
        alt=""
        width={120}
        height={120}
        className="w-[100px] h-[100px] md:w-[160px] md:h-[160px]"
      />
      <span
        className={`text-16-24 md:text-20-28 text-black font-inter-700 text-center`}
      >
        {title}
      </span>
      {action ? (
        <div>
          <ButtonCommon
            title={t("IDS_CREATE_COURSE")}
            size="mini"
            disabled={false}
            bgOnHover={"#059341"}
            buttonType={"primary"}
            onClick={() => {
              router.push("/account/teaching-profile/my-courses/add-new");
            }}
          />
        </div>
      ) : null}
    </div>
  );
};

export default EmptyCourses;
