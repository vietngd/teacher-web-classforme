import React from "react";
import icBird from "@mfc/assests/icons/course/ic_bird_het_cho.svg"
import Image from "next/image";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { useTranslations } from "next-intl";

interface DialogConfirmProps {
  open: boolean,
  title: string,
  content: string,
  handleClose: Function;
  handleConfirm: Function;
}

export default function DialogConfirm(props: DialogConfirmProps) {
  const { open, title, content, handleClose, handleConfirm } = props;
  const t = useTranslations();

  return (
    <DialogCommon
      handleClose={() => handleClose()}
      open={open}
      noBg
      maxWidth="sm"
      showCloseIcon
      footer={
        <div className="flex items-center justify-center gap-[12px]">
          <ButtonCommon
            title={t("IDS_CANCEL")}
            size={"l"}
            onClick={() => {
              handleClose()
            }}
            disabled={false}
            bgOnHover={"#059341"}
            buttonType={"primary"}
          />
          <ButtonCommon
            title={t("IDS_CONFIRM")}
            size={"l"}
            onClick={() => {
              handleConfirm();
            }}
            disabled={false}
            bgOnHover={"#FD7D9E"}
            buttonType={"secondary"}
          />
        </div>
      }
    >
      <Image src={icBird.src} alt="" width={101} height={10} className="sm:w-[101px] sm:h-[100px]" />
      <div className="flex flex-col items-center justify-center gap-1 lg:gap-2">
        <p className="text-center text-14-20 md:text-24-32 font-inter-700 text-black">
          {title}
        </p>
        <p className="text-center text-14-20 md:text-16-24 font-inter-400 text-black">{content}</p>
      </div>
    </DialogCommon>
  );
}