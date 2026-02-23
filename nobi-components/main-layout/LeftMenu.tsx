import clsx from "clsx";
import Image from "next/image";
import { MenuProps } from "@mfc/helpers/interfaces";
import { isEmpty } from "@mfc/helpers/utils/common";
import ic_arrow_down from "@mfc/assests/icons/ic_arrow_down.svg";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

interface Props {
  menuSettings: Array<MenuProps>;
}

const LeftMenu = ({ menuSettings }: Props) => {
  const t = useTranslations()
  const menuData = menuSettings;
  const router = useRouter();
  const { asPath } = router
  const [collapse, setCollapse] = useState<number[]>([1]);
  const handleClickMenu = (url: string) => {
    router.push(url);
  };

  useEffect(() => {
    let findIdx: number = - 1
    if (asPath.includes('/account/my-courses/tutors')) {
      findIdx = 1
    } else if (asPath.includes('/account/my-courses/events')) {
      findIdx = 2
    } else {
      findIdx = menuData.findIndex((it) => asPath.includes(it.url))
    }
    if (findIdx > -1) setCollapse([...collapse, findIdx])
  }, []);

  const matchedUrl = asPath.split("/").slice(0, 3).join("/");
  useEffect(() => {
    const element = document.getElementById(`box${matchedUrl}`);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest",
      });
    }
  }, []);
  return (
    <div className="flex flex-col gap-[16px]">
      {menuData.map((el: MenuProps, idx: number) => {
        const isActivated = asPath.includes(el.url) && el.url !== "/";
        const isOpenCollapse = collapse.includes(idx);
        return (
          <div
            key={idx}
            id={`box${el.url}`}
            className={clsx(
              "text-16-24 font-inter-700 cursor-pointer px-[8px] py-[4px] rounded-[4px] text-black",
              isActivated && isEmpty(el?.subMenu) ? "bg-[#DDE9FF]" : ""
            )}
            onClick={() => isEmpty(el?.subMenu) && handleClickMenu(el.url)}
          >
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => {
                if (!isEmpty(el?.subMenu)) {
                  if (isOpenCollapse)
                    setCollapse([...collapse].filter((v: number) => v !== idx));
                  else setCollapse([...collapse, idx]);
                }
              }}
            >
              <span
                className={clsx(
                  isActivated && isEmpty(el?.subMenu)
                    ? "text-primary"
                    : "text-black"
                )}
              >
                {t(`${el.name}`)}
              </span>
              {!isEmpty(el?.subMenu) && (
                <div className="cursor-pointer">
                  <Image
                    src={ic_arrow_down}
                    alt="icon"
                    width={16}
                    height={16}
                    className={isOpenCollapse ? "rotate-180" : ""}
                  />
                </div>
              )}
            </div>
            {!isEmpty(el?.subMenu) && isOpenCollapse && (
              <div className="flex flex-col gap-2 pt-3">
                {el?.subMenu?.map((sub, index) => {
                  const isSubActive =
                    asPath.includes(sub.url) && sub.url !== "/";
                  return (
                    <div
                      key={index}
                      className={clsx(
                        "px-4 py-1 cursor-pointer rounded-[4px]",
                        isSubActive && isEmpty(sub?.subMenu)
                          ? "bg-[#DDE9FF]"
                          : ""
                      )}
                      onClick={(el) => {
                        el.stopPropagation();
                        handleClickMenu(sub?.url);
                      }}
                    >
                      <div
                        className={clsx(
                          `font-inter-500 text-16-24`,
                          isSubActive && isEmpty(sub?.subMenu)
                            ? "text-primary"
                            : "text-black"
                        )}
                      >
                        {t(`${sub.name}`)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LeftMenu;
