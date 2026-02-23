import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import BirdErrorImg from "@mfc/assests/images/bird_error.svg";
import LoadingImg from "@mfc/assests/images/loading.svg";
import Image from "next/image";
import { useTranslations } from 'next-intl';

type Props = {
  open: boolean,
  content: React.ReactNode,
  title: string,
}
export default function DialogNotiLogout(props: Props) {
  const { open, content, title, } = props;
  const t = useTranslations();
  return (
    <Dialog open={open} maxWidth="sm" PaperProps={{ sx: { borderRadius: "28px", padding: "40px" } }}>
      <div className='m-auto flex flex-col gap-2 md:gap-7'>
        <Image src={BirdErrorImg.src} width={150} height={115} alt='error' className='w-[100px] h-[80px] md:w-[150px] md:h-[115px] m-auto' />
        <div>
          <div className='text-12-18 md:text-20-28 font-inter-700 m-auto text-center'>{title}</div>
          <div className='text-10-14 md:text-16-24 font-inter-400 m-auto text-center'>
            {t("IDS_COME_BACK_LATER")}
          </div>
        </div>
        <div className='m-auto'>
          <Image
            src={LoadingImg.src}
            alt='loading'
            width={66}
            height={66}
            className='m-atuo animate-spin sm:w-[66px] sm:h-[66px] w-[35px] h-[35px]'
          />
        </div>
      </div>

    </Dialog>
  );
}