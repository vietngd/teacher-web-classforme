"use client";

import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { useRouter } from "next/router";
import { MenuProps } from "@mfc/helpers/interfaces";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

interface Props {
  menuSettings: Array<MenuProps>;
  hiddenSubMenu?: boolean
}

export const LeftMenuMobile = ({ menuSettings, hiddenSubMenu = false }: Props) => {
  const t = useTranslations()
  const menuData = menuSettings;
  const router = useRouter();
  const { pathname } = router;
  const [subMenu, setSubMenu] = useState<Array<MenuProps>>([]);

  const handleClickMenu = (url: string) => {
    router.push(url);
  };

  useEffect(() => {
    if (hiddenSubMenu) return
    let findItem = menuData.find((it) => pathname.includes(it.url));
    if (findItem && findItem.subMenu) {
      setSubMenu(findItem.subMenu);
    }
  }, []);
  useEffect(() => {
    const element = document.getElementById(`${pathname}`);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest",
      });
    }
  }, []);

  return (
    <>
      <div
        className={clsx(
          "flex md:hidden w-ful bg-[#EDEEF0]",
          "flex-row px-[16px] space-x-4 md:space-x-10 overflow-auto hidden-scroll-bar"
        )}
      >
        {menuData.map((item: MenuProps, index: number) => {
          const isActivated = pathname.includes(item.url) && item.url !== "/";
          return (
            <div
              onClick={() => {
                if (isEmpty(item?.subMenu)) {
                  handleClickMenu(item.url);
                } else {
                  handleClickMenu(item?.subMenu ? item?.subMenu[0].url : "");
                  setSubMenu(item?.subMenu || []);
                }
              }}
              id={`box${item.url}`}
              key={index}
              className={`${isActivated
                ? "border-primary font-inter-700 text-primary"
                : "border-transparent font-inter-500 text-[#6D6D6D]"
                } pt-2 pb-1.5 border-b-[3px] hover:border-primary whitespace-nowrap cursor-pointer`}
            >
              <p className="text-14-20 md:text-16-24 m-0 hover:font-inter-700">
                {t(`${item.name}`)}
              </p>
            </div>
          );
        })}
      </div>
      {!isEmpty(subMenu) ? (
        <div
          className={clsx(
            "w-full flex md:hidden bg-[#EDEEF0]",
            "px-[16px] pt-3"
          )}
        >
          <div
            className={
              "flex flex-row overflow-auto hidden-scroll-bar !border-blueBorder border-[1px] rounded"
            }
          >
            {subMenu?.map((sub, index) => {
              const isSubActive = pathname.includes(sub.url) && sub.url !== "/";
              return (
                <div
                  id={`${sub.url}`}
                  key={index}
                  className={`
                    ${isSubActive ? "bg-[#ECF3FF]" : ""} 
                    ${index < subMenu.length - 1 ? "border-r-[1px]" : ""} 
                    px-2 py-1 whitespace-nowrap !border-blueBorder`}
                  onClick={(el) => {
                    el.stopPropagation();
                    handleClickMenu(sub?.url);
                  }}
                >
                  <p className="text-14-20 font-inter-400">{t(`${sub.name}`)}</p>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
};
