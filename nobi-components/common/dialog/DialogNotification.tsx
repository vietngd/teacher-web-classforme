import React, { useState } from "react";
import icBird from "@mfc/assests/icons/course/ic_bird_het_cho.svg"
import Image from "next/image";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import LoadingImg from "@mfc/assests/images/loading.svg";

interface DialogNotiProps {
  open: boolean,
  title: string,
  handleClose: Function;
}

export default function DialogNotification(props: DialogNotiProps) {
  const { open, title, handleClose } = props;

  return (
    <DialogCommon
      handleClose={() => handleClose()}
      open={open}
      noBg
      maxWidth="sm"
    >
      <Image src={icBird.src} alt="" width={101} height={10} className="sm:w-[101px] sm:h-[100px]" />
      <div className="flex flex-col items-center justify-center gap-1 lg:gap-2">
        <p className="text-center text-14-20 md:text-24-32 font-inter-700 text-black">
          {title}
        </p>
        <img src={LoadingImg.src} alt='loading' width={66} className='m-atuo animate-spin' />
      </div>
    </DialogCommon>
  );
}