import LogoBird from "@mfc/assests/images/logo.svg";
import { oauth2Logout } from "@mfc/helpers/utils/oauth2";
import MenuItem from "@mui/material/MenuItem";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import BasicButton from "../common/v3/BasicButton";
import BasicDialog from "../common/v3/BasicDialog";

const LogoutConfirmModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  const t = useTranslations();

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  return (
    <>
      <MenuItem onClick={handleOpen} className="menu-item">
        {t("IDS_LOGOUT")}
      </MenuItem>
      <BasicDialog
        key={open ? "open" : "close"} // Thêm key vào đây
        open={open}
        onClose={() => {
          handleClose();
        }}
      >
        <div className="flex flex-col items-center justify-center p-0 md:p-2">
          <div className="w-full flex items-center justify-center mb-4 md:mb-6">
            <Image
              src={LogoBird.src}
              alt=""
              width={180}
              height={124}
              className="w-[100px] h-[69px] md:w-[180px]  md:h-[124px]"
            />
          </div>
          <p className="text-16-24 md:text-24-32 text-[#252EAE] font-inter-700 mb-1 md:mb-2">
            {t("IDS_LOGOUT")}
          </p>
          <p className="text-14-20 md:text-16-24 text-black font-inter-400 mb-4 md:mb-6">
            {t("IDS_CONFIRM_LOGOUT")}
          </p>
          <div className="flex gap-2 md:gap-4">
            <BasicButton
              size="lg"
              variant="outlined"
              color="green"
              onClick={handleClose}
              classes={
                "bg-white border-[1.5px] sm:border-[2px] !border-[#059341] !h-[36px] md:!h-[40px]"
              }
            >
              <span className="normal-case text-[#059341]">
                {t("IDS_CANCEL")}
              </span>
            </BasicButton>
            <BasicButton
              size="lg"
              variant="contained"
              color="green"
              onClick={() => {
                oauth2Logout();
              }}
              classes={"!h-[36px] md:!h-[40px]"}
            >
              {t("IDS_LOGOUT")}
            </BasicButton>
          </div>
        </div>
      </BasicDialog>
    </>
  );
};

export default LogoutConfirmModal;
