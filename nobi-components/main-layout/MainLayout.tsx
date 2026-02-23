import { MenuProps } from "@mfc/helpers/interfaces";
import { isMobileDevice } from "@mfc/helpers/utils/common";
import HeaderMenuBar from "@mfc/nobi-components/main-layout/Header";
import LeftMenu from "@mfc/nobi-components/main-layout/LeftMenu";
import clsx from "clsx";
import { useEffect, useState } from "react";
import LayoutFooter from "@mfc/nobi-components/main-layout/LayoutFooter";
import LayoutHeader from "@mfc/components/layout/LayoutHeader";
import LeftMenuV2 from "./LeftMenuV2";

interface MainLayoutProps {
  children: React.ReactNode | React.ReactElement;
  noBg?: boolean;
  noFooter?: boolean;
  hiddenLeftMenu?: boolean;
  hiddenPx?: boolean;
  hiddenPy?: boolean;
  menuSettings?: Array<MenuProps>;
  isChat?: boolean;
  subHeader?: React.ReactNode | React.ReactElement;
  V2?: boolean;
  noContainer?: boolean;
}

const MainLayout = (props: MainLayoutProps) => {
  const {
    children,
    noFooter,
    hiddenLeftMenu,
    hiddenPx,
    menuSettings,
    isChat,
    subHeader,
    V2,
    hiddenPy,
    noContainer,
  } = props;
  const [userAgent, setUserAgent] = useState<any>("");
  const [openApp, setOpenApp] = useState<boolean>(false);

  useEffect(() => {
    setOpenApp(isMobileDevice(userAgent));
  }, [userAgent]);

  useEffect(() => {
    setUserAgent(navigator.userAgent || "");
  }, []);

  if (isChat) {
    return (
      <div className="h-full">
        <div className="flex flex-col flex-1 font-inter-400 h-full">
          <div className="xl:sticky z-50 top-0">
            <LayoutHeader />
            <HeaderMenuBar />
          </div>
          <div className="flex-1 flex flex-col bg-[#EDEEF0] overflow-auto">
            <div
              className={clsx(
                !hiddenLeftMenu
                  ? "md:w-5/6 w-full flex-1 flex !overflow-hidden"
                  : "w-full flex-1 flex !overflow-hidden"
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col flex-1 min-h-screen font-inter-400">
      <div className={"xl:sticky z-50 top-0"}>
        <LayoutHeader />
        <HeaderMenuBar />
        {subHeader}
      </div>

      <div className="flex-1 flex flex-col auto bg-[#EDEEF0]">
        <div
          className={clsx(
            `flex flex-1 border-b border-1 border-gray-1 gap-4`,
            hiddenPx ? "" : "px-4 md:px-[32px] ",
            hiddenPy ? "" : "py-4 md:py-6",
            noContainer ? "" : "container mx-auto"
          )}
        >
          {!hiddenLeftMenu && (
            <div className="hidden md:flex md:w-[212px] flex-col h-full">
              {V2 ? (
                <LeftMenuV2 menuSettings={menuSettings ?? []} />
              ) : (
                <LeftMenu menuSettings={menuSettings ?? []} />
              )}
            </div>
          )}
          <div
            className={clsx(
              hiddenLeftMenu ? "w-full" : "w-full md:w-[calc(100%_-_228px)]",
              "flex-1"
            )}
          >
            {children}
          </div>
        </div>
        {!noFooter && (
          <div className="py-3 lg:px-0 px-6">
            <LayoutFooter noBg />
          </div>
        )}
      </div>
    </div>
  );
};

export default MainLayout;
