import { Collapse, Icon } from "@mui/material";
import { useState } from "react";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface Props {
  children?: React.ReactNode;
  title?: string;
  isCollapse?: boolean;
  subTitle?: any;
  open?: boolean;
}

const TitleComponent = (props: Props) => {
  const { children, title, isCollapse = true, open = true, subTitle } = props;
  const [isOpen, setIsOpen] = useState<boolean>(open);
  const t = useTranslations();
  return (
    <div>
      {title && (
        <div className={`flex justify-between`}>
          <div>
            <p className="text-14-20 lg:text-20-28 font-inter-700">{title}</p>
            {subTitle && isOpen && (
              <p className="italic text-14-20 text-[#454545] font-inter-400 pt-1">
                {subTitle}
              </p>
            )}
          </div>
          {isCollapse ? (
            <Image
              src={IcCaretDown.src}
              width={24}
              height={24}
              alt=""
              onClick={() => setIsOpen(!isOpen)}
              style={{
                transform: `${isOpen ? "rotate(180deg)" : "rotate(0deg)"}`,
                transition: "transform .2s ease-out",
              }}
              className="cursor-pointer"
            />
          ) : null}
        </div>
      )}
      {isCollapse ? (
        <Collapse
          in={isOpen}
          sx={{
            textAlign: "left",
          }}
        >
          <div className={`pt-4 lg:pt-6`}>{children}</div>
        </Collapse>
      ) : (
        children
      )}
    </div>
  );
};

export default TitleComponent;
