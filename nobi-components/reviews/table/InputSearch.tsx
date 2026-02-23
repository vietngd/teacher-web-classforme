import clsx from "clsx";
import React from "react";
import Image from "next/image";
import SearchIcon from "@mfc/assests/icons/ic_search_v3.svg";

interface Props {
  value: string;
  fullWidth?: boolean;
  placeholder?: string;
  setTerm: Function;
}

const InputSearch = (props: Props) => {
  const { value, placeholder, setTerm, fullWidth } = props;

  return (
    <div
      className={`w-full ${
        fullWidth ? "flex-1" : "md:w-[324px]"
      } h-[40px] md:h-[40px] flex items-center gap-2 px-2 md:px-4 py-1 md:py-2 rounded-[5px] border-[1px] border-blue-300`}
    >
      <Image
        alt=""
        src={SearchIcon.src}
        width={24}
        height={24}
        className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]"
      />
      <input
        value={value}
        type="text"
        className={clsx(
          "w-full h-full focus:border-none text-16-24 font-inter-400 tracking-[0.2px]",
          "placeholder:text-gray-1 focus-visible:outline-none placeholder:text-14-20"
        )}
        placeholder={placeholder}
        onChange={(e: any) => {
          setTerm(e?.target?.value);
        }}
      />
    </div>
  );
};
export default InputSearch;
