import React, { useState } from "react";
import { isEmpty } from "@mfc/helpers/utils/common";
import MessageSection from "@mfc/components/layout/MessageSection";
import { Avatar } from "@mui/material";
import Menu from "@mui/material/Menu";
import { MENU_PROFILE } from "@mfc/helpers/constants/constants";
import Link from "next/link";
import MenuItem from "@mui/material/MenuItem";
import LoginBtn from "@mfc/components/landing-page/LoginBtn";
import { useAppSelector } from "@mfc/redux/hooks";
import { useRouter } from "next/router";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import Notification from "@mfc/components/notification/Notification";
import LogoutConfirmModal from "../loginV2/LogoutConfirmModal";
import { useTranslations } from "next-intl";
import { AlertCircle } from "../common/Icons";

const UserMenu = () => {
  const router = useRouter();
  const t = useTranslations();

  const { profile } = useAppSelector((state) => state.common);
  const { isContractRequired } = useAppSelector((state) => state.common);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const renderAvatar = (isMenu?: boolean) => {
    return (
      <div className="relative">
        {profile?.avatar ? (
          <Avatar
            src={profile?.avatar}
            sx={{ width: isMobile ? 24 : 32, height: isMobile ? 24 : 32 }}
          />
        ) : (
          <Avatar
            sx={{
              bgcolor: "#252EAE",
              width: isMobile ? 24 : 32,
              height: isMobile ? 24 : 32,
            }}
            className="uppercase text-12-12"
          >
            {profile?.name?.substring(0, 1)}
          </Avatar>
        )}
        {isContractRequired && !isMenu && (
          <div className="absolute bg-white rounded-full top-0 right-0">
            <AlertCircle width={14} height={14} />
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="relative">
      {!isEmpty(profile) ? (
        <div className="flex items-center gap-3 sm:gap-4">
          <MessageSection />
          <Notification />

          <div
            className="flex items-center gap-1 p-1 rounded-full bg-[#DDE9FF] cursor-pointer hover:bg-[#9CBAFF] transition-colors"
            onClick={handleClick}
            role="presentation"
          >
            {renderAvatar()}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.0969 4.35469C10.0682 4.28644 10.0199 4.22821 9.95821 4.18733C9.89648 4.14646 9.82403 4.12477 9.75 4.125H2.25C2.17596 4.12477 2.10352 4.14646 2.04179 4.18733C1.98006 4.22821 1.93181 4.28644 1.90312 4.35469C1.87611 4.42396 1.86925 4.49946 1.88335 4.57246C1.89746 4.64545 1.93194 4.71297 1.98281 4.76719L5.73281 8.51719C5.80449 8.5865 5.90029 8.62524 6 8.62524C6.0997 8.62524 6.19551 8.5865 6.26718 8.51719L10.0172 4.76719C10.0681 4.71297 10.1025 4.64545 10.1166 4.57246C10.1307 4.49946 10.1239 4.42396 10.0969 4.35469Z"
                fill="black"
              />
            </svg>
          </div>

          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              style: {
                minWidth: 220,
                marginTop: 8,
                borderRadius: 12,
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              },
            }}
          >
            <div className="flex items-center gap-2 border-b border-[#DDE9FF] px-4 py-2">
              {renderAvatar(true)}
              <span className="text-14-20 text-[#303030] font-inter-700">
                {profile?.name}
              </span>
            </div>
            <Link href={"/account/settings/contract-info"}>
              <MenuItem className="menu-item">
                <div className="flex items-center">
                  {t("IDS_CONTRACT_INFO")}&nbsp;
                  {isContractRequired && <AlertCircle width={12} height={12} />}
                </div>
              </MenuItem>
            </Link>
            {MENU_PROFILE.map((el: any) => {
              return (
                <Link key={el?.type} href={el?.type}>
                  <MenuItem className="menu-item">
                    {t(`${el?.name}`)}&nbsp;
                  </MenuItem>
                </Link>
              );
            })}
            <LogoutConfirmModal />
          </Menu>
        </div>
      ) : (
        <LoginBtn title={t("IDS_LOGIN")} type="button" />
      )}
    </div>
  );
};

export default UserMenu;
