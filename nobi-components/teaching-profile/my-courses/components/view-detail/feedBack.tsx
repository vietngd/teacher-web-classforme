import { Collapse, Icon } from "@mui/material";
import { useState } from "react";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import Image from "next/image";

interface Props {
  children?: React.ReactNode;
  title: string;
}

export const FeedBack = (props: Props) => {
  const { children, title } = props;
  const [isOpen, setIsOpen] = useState<boolean>(true);
  return (
    <div>
      <div className="flex justify-between">
        <p className="text-14-20 lg:text-16-24 text-[#F43434] font-inter-700">{title}</p>
        <Image
          src={IcCaretDown.src}
          width={24} height={24} alt=""
          onClick={() => setIsOpen(!isOpen)}
          style={{
            transform: `${isOpen ? "rotate(180deg)" : "rotate(0deg)"}`,
            transition: "transform .2s ease-out",
          }}
          className="cursor-pointer"
        />
      </div>
      <Collapse
        in={isOpen}
        sx={{
          textAlign: "left",
        }}
      >
        {children}
      </Collapse>
    </div>
  );
};