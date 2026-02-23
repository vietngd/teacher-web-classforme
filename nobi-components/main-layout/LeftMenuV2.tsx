import { MenuProps } from "@mfc/helpers/interfaces";
import { isEmpty } from "@mfc/helpers/utils/common";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface Props {
  menuSettings: Array<MenuProps>;
}

const LeftMenuV2 = ({ menuSettings }: Props) => {
  const t = useTranslations()
  const menuData = menuSettings;
  const router = useRouter();
  const { pathname, query } = router;
  const [collapse, setCollapse] = useState<number[]>([]);
  const handleClickMenu = (url: string) => {
    router.push(url);
  };

  useEffect(() => {
    let findIdx = menuData.findIndex((item) =>
      pathname.includes(item.url.split("?")[0])
    );
    if (findIdx > -1 && !collapse.includes(findIdx)) {
      setCollapse([...collapse, findIdx]);
    }
  }, [pathname, menuData, collapse]);

  // Cập nhật logic isActivated
  const isActivated = (menuUrl: string, idx: number) => {
    // Bỏ qua việc sử dụng đối tượng URL và window.location.origin
    const [menuPath, menuQueryParams] = menuUrl.split("?");
    const menuQuery = new URLSearchParams(menuQueryParams).get("status");
    const currentStatus = query.status;

    const isPathMatch = pathname.includes(menuPath);
    const isQueryMatch =
      menuQuery === currentStatus ||
      (menuQuery && currentStatus && currentStatus.includes(menuQuery));

    return isPathMatch && isQueryMatch;
  };

  return (
    <div className="flex flex-col gap-[16px]">
      {menuData.map((el: MenuProps, idx: number) => {
        // Cập nhật sử dụng isActivated với mỗi menu item
        const activated = isActivated(el.url, idx);
        const isOpenCollapse = collapse.includes(idx);
        return (
          <div
            key={idx}
            id={`box${el.url}`}
            className={clsx(
              "text-16-24 font-inter-700 cursor-pointer px-[8px] py-[4px] rounded-[4px] text-black",
              activated && isEmpty(el?.subMenu) ? "bg-[#DDE9FF]" : ""
            )}
            onClick={() => isEmpty(el?.subMenu) && handleClickMenu(el.url)}
          >
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => {
                if (!isEmpty(el?.subMenu)) {
                  const newCollapse = isOpenCollapse
                    ? collapse.filter((v) => v !== idx)
                    : [...collapse, idx];
                  setCollapse(newCollapse);
                }
              }}
            >
              <span
                className={clsx(
                  activated && isEmpty(el?.subMenu)
                    ? "text-primary"
                    : "text-black"
                )}
              >
                {t(`${el.name}`)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LeftMenuV2;
