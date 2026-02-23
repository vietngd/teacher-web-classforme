import clsx from "clsx";
import React from "react";
import Image from "next/image";
import SearchIcon from "@mfc/assests/icons/ic_search_v3.svg";

interface Props {
  value: string;
  placeholder?: string;
  setTerm: Function;
}

const InputSearchIncome = (props: Props) => {
  const {value, placeholder, setTerm} = props;

  return (
    <div
      className="w-full md:w-[220px] h-[40px] md:h-[40px] flex items-center gap-2 px-4 py-2 rounded-[5px] border-[1px] border-blue-300">
      <Image alt="" src={SearchIcon.src} width={24} height={24} className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]"/>
      <input
        value={value}
        type="text"
        className={clsx(
          "w-full h-full focus:border-none text-16-24 font-inter-500 tracking-[0.2px]",
          "placeholder:text-[#888] focus-visible:outline-none placeholder:text-14-20"
        )}
        placeholder={placeholder}
        onChange={(e: any) => {
          setTerm(e?.target?.value)
        }}
      />
    </div>
  );
}
export default InputSearchIncome;