import React from "react";
import Image from "next/image";
import ic_chat_white from "@mfc/assests/icons/course/ic_chat_white.svg";
import Link from "next/link";

interface Props {
  uai: string;
  children?: React.ReactNode;
}

const SendMessageButton: React.FC<Props> = ({ uai, children }) => {
  if (!uai) return <></>;

  return (
    <Link href={`/account/chat?uai=${uai}`}>
      {children ? (
        children
      ) : (
        <button className="bg-[#FD7D9E] flex items-center justify-center rounded-[4px] h-9 cursor-pointer w-11">
          <Image
            src={ic_chat_white}
            alt=""
            width={24}
            height={24}
            className="w-[24px] h-[24px] lg:w-[24px] lg:h-[24px]"
          />
        </button>
      )}
    </Link>
  );
};

export default SendMessageButton;
