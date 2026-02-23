import clsx from "clsx";
import Image from "next/image";
import { MenuProps } from "@mfc/helpers/interfaces";
import { isEmpty } from "@mfc/helpers/utils/common";
import ic_arrow_down from "@mfc/assests/icons/ic_arrow_down.svg";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import { MenuSettingsTeachingPlan } from "@mfc/helpers/constants/constants";

const TeachingPlanLeftMenu = () => {
  const t = useTranslations()
  const menuData = MenuSettingsTeachingPlan;
  const router = useRouter();
  const { asPath, pathname } = router
  const [collapse, setCollapse] = useState<number[]>([1]);
  const handleClickMenu = (url: string) => {
    router.push(url);
  };
  useEffect(() => {
    let findIdx: number = - 1
    if (asPath.includes('/account/teaching-plan/document')) {
      findIdx = 2
    } else if (asPath.includes('/account/teaching-plan/tutors')) {
      findIdx = 3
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
    <div className="flex flex-col">
      {menuData.map((el: MenuProps, idx: number) => {
        const isActivated = asPath.includes(el.url);
        const isOpenCollapse = collapse.includes(idx);
        return (
          <div key={idx}>
            {idx === 2 &&
              <div className="custom-first-menu-item pl-4 pb-[2px]">
                <p className="text-[#6D6D6D] text-14-20 font-inter-700 uppercase">{t('IDS_DOCCUMENT_TEACHING_PLAN')}</p>
              </div>
            }
            <div
              id={`box${el.url}`}
              className={clsx(
                "text-16-24 font-inter-700 cursor-pointer pl-4 pr-2 py-[6px] rounded-[4px] text-black relative",
                isActivated && isEmpty(el?.subMenu) ? "bg-[#DDE9FF]" : "",
                !isEmpty(el?.subMenu) && "custom-menu-item"
              )}
              onClick={() => isEmpty(el?.subMenu) && handleClickMenu(el.url)}
            >
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => {
                  if (!isEmpty(el?.subMenu)) {
                    if (isOpenCollapse) setCollapse([...collapse].filter((v: number) => v !== idx));
                    else setCollapse([...collapse, idx]);
                  }
                }}
              >
                <span
                  className={clsx(
                    isActivated && isEmpty(el?.subMenu) ? "text-primary" : "text-black"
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
            </div>
            {!isEmpty(el?.subMenu) && isOpenCollapse && (
              <div className="flex flex-col">
                {el?.subMenu?.map((sub, index) => {
                  const isSubActive = asPath.includes(sub.url) && sub.url !== "/";
                  return (
                    <div
                      key={index}
                      className={clsx(
                        "pl-5 pr-4 py-1 cursor-pointer rounded-[4px] relative",
                        "custom-menu-item",
                        isSubActive && isEmpty(sub?.subMenu) ? "bg-[#DDE9FF] menu-active" : "",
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

export default TeachingPlanLeftMenu;
