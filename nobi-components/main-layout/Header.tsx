"use client";

import React, { Fragment, useEffect } from "react";
import clsx from "clsx";
import { useRouter } from "next/router";
// import { router } from "next/client";
import Link from "next/link";
// import { isUserSpecial } from "@mfc/helpers/utils/common";
import { useAppSelector } from "@mfc/redux/hooks";
import { useTranslations } from "next-intl";

interface TabItemProps {
  route: string;
  name: string;
  parent?: string;
}

const HeaderMenuBar = () => {
  const t = useTranslations();
  const tabs: Array<TabItemProps> = [
    {
      route: "/account/calendar",
      name: t("IDS_SCHEDULE"),
    },
    {
      parent: "/account/teaching-profile",
      route: "/account/teaching-profile/teacher-profile",
      name: t("IDS_TEACHING_PROFILE"),
    },
    {
      parent: "/account/my-courses",
      route: "/account/my-courses/all",
      name: t("IDS_MY_CLASSES"),
    },
    {
      route: "/account/statistical",
      name: t("IDS_STATISTICS"),
    },
    {
      route: "/account/reviews",
      name: t("IDS_REVIEW"),
    },
    {
      route: "/account/chat",
      name: t("IDS_MESSAGES"),
    },
    {
      route: "/account/community",
      name: t("IDS_COMMUNITY"),
    },
    // {
    //   route: "/account/digital-classes",
    //   name: t("IDS_DIGITAL_CLASSES"),
    // },
  ];
  const { profile } = useAppSelector((state) => state.common);
  const router = useRouter();
  useEffect(() => {
    const element = document.getElementById(`box${router.pathname}`);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest",
      });
    }
  }, []);
  return (
    <div
      className={clsx(
        "w-full h-[40px]",
        "flex flex-row px-[16px] xl:px-[112px] bg-blueGray space-x-3 md:space-x-10 overflow-auto hidden-scroll-bar"
      )}
    >
      {tabs.map((item: TabItemProps, index: number) => {
        const active =
          router.pathname.includes(item.route) ||
          (item.parent && router.pathname.includes(item.parent));
        // const isHiddenSpecial = item.route.includes('/account/community') && !isUserSpecial(profile?.id)
        // if (isHiddenSpecial) return <Fragment key={index}></Fragment>
        return (
          <Link href={`${item.route}`} target="_self" key={index}>
            <div
              // onClick={() => router.push(`${item.route}`)}
              id={`box${item.route}`}
              className={`${
                active ? "border-white" : ""
              } pt-2 pb-1.5 border-b-2 border-blueGray hover:border-white whitespace-nowrap cursor-pointer`}
            >
              <p
                className={`text-14-20 md:text-16-24 font-inter-500 text-white m-0 hover:font-inter-700 ${
                  active ? "font-inter-700" : ""
                }`}
              >
                {item.name}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
export default HeaderMenuBar;
