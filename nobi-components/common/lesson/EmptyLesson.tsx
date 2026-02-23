import { useRouter } from "next/router";
import React, { ReactNode } from "react";

import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface EmptyLessonProps {
  title: string | ReactNode;
  content?: string;
  isShowButton: boolean;
}

export const EmptyLesson = ({
  title,
  content,
  isShowButton,
}: EmptyLessonProps) => {
  const router = useRouter();
  const t = useTranslations();
  return (
    <div className="bg-white rounded-lg p-8 md:p-6 flex flex-col items-center justify-center gap-3 h-full">
      <div
        className={"flex flex-col items-center justify-center gap-1 md:py-1"}
      >
        <p className="text-center text-black text-14-20 md:text-16-24 font-inter-700 tracking-[0.2px]">
          {title}
        </p>
        <p className="text-center text-gray-5c5c5c text-12-16 md:text-14-20 font-inter-500 tracking-[0.2px]">
          {content}
        </p>
      </div>
      <div
        className={clsx(
          isShowButton ? "opacity-1 flex" : "opacity-0 hidden md:flex"
        )}
      >
        <ButtonCommon
          title={t("IDS_EXPLORE_COURSES")}
          size={"s"}
          onClick={() => {
            // router.push({pathname: "/courses"})
          }}
          disabled={!isShowButton}
          bgOnHover={"#FD7D9E"}
          buttonType={"secondary"}
        />
      </div>
    </div>
  );
};
