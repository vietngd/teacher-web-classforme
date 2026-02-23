import IcEmptyPoint from "@mfc/assests/icons/ic_empty_point.svg";
import Image from "next/image";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import React from "react";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

interface Props {
  title: string;
  className?: string;
  icon: any;
  content?: string;
  action?: boolean;
}

const EmptyDataCourse = ({
  title,
  icon,
  content,
  className = "flex",
  action = false,
}: Props) => {
  const router = useRouter();
  const t = useTranslations();

  return (
    <div
      className={`${className} md:flex-1 flex-col justify-center items-center md:px-[80px] md:py-[72px] gap-6 md:gap-4 h-[268px] md:h-auto`}
    >
      <Image
        src={icon.src}
        alt=""
        width={100}
        height={100}
        className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
      />
      <div className={"flex flex-col items-center gap-2 md:gap-4"}>
        <div className={"flex flex-col"}>
          <span
            className={`text-14-20 md:text-20-28 text-black font-inter-500 text-center`}
          >
            {title}
          </span>
          {content ? (
            <span
              className={`text-14-20 md:text-20-28 text-black font-inter-500 text-center`}
            >
              {content}
            </span>
          ) : null}
        </div>
        {action ? (
          <div>
            <ButtonCommon
              title={t("IDS_CREATE_NEW_COURSE")}
              size="mini"
              disabled={false}
              bgOnHover={"#059341"}
              buttonType={"secondary"}
              onClick={() => {
                router.push("/account/teaching-profile/my-courses/add-new");
              }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default EmptyDataCourse;
