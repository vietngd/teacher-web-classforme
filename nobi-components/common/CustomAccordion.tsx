import caretDown from "@mfc/assests/icons/CaretDown.svg";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { Collapse, Icon, useMediaQuery } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

function CustomAccordion(props: {
  data: {
    question: string;
    answer: JSX.Element;
  };
}) {
  const { data } = props;
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={"flex flex-col gap-1 md:gap-2"}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`flex justify-between items-center bg-[#ecf3ff] rounded-md border border-[#c2d7ff]
          p-2 md:py-4 md:px-5"
        }`}
      >
        <span className="text-14-20 font-inter-700 md:text-16-24">{data.question}</span>
        <Image
          src={caretDown.src}
          width={24} height={24} alt=""
          style={{
            transform: `${isOpen ? "rotate(0deg)" : "rotate(180deg)"}`,
            transition: "transform .2s ease-out",
          }}
          className="cursor-pointer"
        />
      </div>
      {
        !isOpen ?
          <Collapse
            in={!isOpen}
            sx={{
              textAlign: "left",
            }}
          >
            <div className="md:py-4 md:px-5 md:text-16-24 text-14-20 font-inter-400 p-2 items-center bg-[#ecf3ff] rounded-md border border-[#c2d7ff]">
              {data.answer}
            </div>
          </Collapse>
          : null
      }
    </div>
  );
}

export default CustomAccordion;
