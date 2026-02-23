import IcCaretUp from "@mfc/assests/icons/CaretUpWhite.svg";
import IcTrash from "@mfc/assests/icons/TrashWhite.svg";
import { Collapse } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

interface Props {
  children?: React.ReactNode;
  title: string;
  onDeleteCallback?: Function;
}

const CollapseCompoment = (props: Props) => {
  
  const {children, title, onDeleteCallback} = props;
  const [isOpen, setIsOpen] = useState<boolean>(true);
  return (
    <div className="">
      <div className={`flex items-center justify-between px-3 py-2 md:px-6 md:py-3 bg-blue-400 rounded-t-lg duration-700 ${isOpen ? "" : "rounded-b-lg"}`}>
        <p className="text-14-20 lg:text-20-28 font-inter-700 text-white">{title}</p>
        <div className="space-x-[10px] flex items-center">
          {
            onDeleteCallback ?
              <Image
                width={20}
                height={20}
                src={IcTrash.src}
                alt=""
                className="cursor-pointer w-5 h-5 md:w-6 md:h-6"
                onClick={() => onDeleteCallback()}
              />
              : null
          }
          <Image
            width={20}
            height={20}
            src={IcCaretUp.src}
            alt=""
            className="cursor-pointer w-5 h-5 md:w-6 md:h-6"
            onClick={() => setIsOpen(!isOpen)}
            style={{
              transform: `${isOpen ? "rotate(0deg)" : "rotate(180deg)"}`,
              transition: "transform 0.2s ease-out",
            }}/>
        </div>
      </div>
      <Collapse
        in={isOpen}
        className="border border-t-0 border-blue-400 rounded-b-lg"
      >
        {children}
      </Collapse>
    </div>

  );
};

export default CollapseCompoment;