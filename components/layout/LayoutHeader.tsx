import Image from "next/image";
import logo_header from "@mfc/assests/images/logo_header.svg";
import MenuIcon from "@mfc/assests/icons/List.svg";
import IcVietnam from "@mfc/assests/icons/ic_vietnam.svg";
import CaretDown from "@mfc/assests/icons/ic_caret_down.svg";
import { MenuProps } from "@mfc/helpers/interfaces";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { setMenu } from "@mfc/redux/slices/common";
import UserMenu from "@mfc/components/user/UserMenu";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const menuStudent: Array<MenuProps> = [
  { name: "Lịch dạy", url: "/lich-day" },
];
export const menu: Array<MenuProps> = [];

const LayoutHeader = () => {
  const t = useTranslations();

  const dispatch = useAppDispatch();
  const router = useRouter();
  // const { support } = router.query
  // if (support === 'app') return null
  const { loadingProfileFirst } = useAppSelector((state) => state.common);
  console.log("loadingProfileFirst", loadingProfileFirst);
  // const menuData = !isEmpty(profile) ? menuStudent : menu

  const handleOpenMenu = () => {
    dispatch(setMenu(true));
  };

  return (
    <div className="w-full h-[64px] md:h-[76px] sticky top-0 z-50 bg-white px-4 md:px-[40px] flex item-center rounded-[0_0_24px_24px] md:rounded-[0px] shadow-[1px_2px_4px_rgba(0,0,0,0.15)] md:shadow-[0px_2px_0px_rgba(0,0,0,0.04)]">
      <div className="w-full flex items-center justify-between">
        <div className="flex gap-[56px] items-center">
          <div className="flex items-end gap-2">
            <div
              className="flex min-w-[138px] w-[138px] cursor-pointer"
              onClick={() => router.push("/")}
            >
              <Image
                src={logo_header.src}
                alt="logo"
                width={92}
                height={60}
                className="h-[36px] md:h-[60px] w-[56px] md:w-[92px] md:min-w-[92px] cursor-pointer"
                onClick={() => window.location.href = "https://classforme.edu.vn/"}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[12px]">
          <div
            className={
              "hidden md:block font-inter-500 text-primary text-16-24 tracking-[0.2px] mr-[28px]"
            }
          >
            <Link href={"/account/affiliate"}>
              <button className={"p-[8px] rounded-[4px] bg-blue-ribbon-100"}>
                {t("IDS_INVITE_TEACHER")}{" "}
              </button>
            </Link>
          </div>
          {!loadingProfileFirst && <UserMenu />}

          <div className="hidden lg:flex items-center w-[50px] gap-2">
            <div className="flex items-center justify-center">
              <Image
                src={IcVietnam.src}
                alt="icon"
                width={30}
                height={20}
                className="h-[19px] w-auto sm:h-[20px]"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image src={CaretDown.src} alt="icon" width={12} height={12} />
            </div>
          </div>

          {/* Menu icon Mobile */}
          {/*<div className="md:hidden cursor-pointer min-w-[24px] h-[24px]" onClick={handleOpenMenu}>*/}
          {/* Hidden menu bar */}
          <div
            className="hidden cursor-pointer min-w-[24px] h-[24px]"
            onClick={handleOpenMenu}
          >
            <Image src={MenuIcon.src} alt="icon" width={24} height={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayoutHeader;
