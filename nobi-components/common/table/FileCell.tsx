import Image from "next/image";
import React from "react";
import FileText from "@mfc/assests/icons/FileText.svg";

type Props = {
  quantity: number;
  onCallBackAction: Function;
};

const FileCell = ({ quantity, onCallBackAction }: Props) => {
  if (quantity >= 1) {
    return (
      <div
        className={`w-[48px] md:w-[56px] h-[16px] md:h-[24px] flex flex-row bg-blue-100 items-center rounded m-auto cursor-pointer justify-center`}
        onClick={() => onCallBackAction()}
      >
        <Image
          src={FileText.src}
          width={16}
          height={16}
          className="mx-[3.5px] md:h-[20px] md:w-[20px] h-[12px] w-[12px]"
          alt=""
        />
        <span>
          {quantity > 10 ? "10+" : quantity === 1 ? "" : `${quantity}`}
        </span>
      </div>
    );
  }

  return <div className="flex justify-center text-center">-</div>;
};

export default FileCell;
