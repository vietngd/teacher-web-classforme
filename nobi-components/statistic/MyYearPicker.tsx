import CalendarBlack from "@mfc/assests/icons/CalendarBlack.svg";
import CalendarGray from "@mfc/assests/icons/CalendarGray.svg";
import HeaderNext from "@mfc/assests/icons/header-super-next-btn.svg";
import HeaderPrev from "@mfc/assests/icons/header-super-prev-btn.svg";
import {
  showEvery20years,
} from "@mfc/helpers/utils/calendar";
import { Popover } from "@mui/material";
import Image from "next/image";
import * as React from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";

export interface ITestDateProps {
  yearSelected: any;
  setSelectedYear: any;
  valueDisplay?: string;
  setValueDisplay: any;
  setAnchorElement: any;
  hideValueOnFirstRender?: boolean;
  isMini?: boolean;
  placeholder?: string;
  fontSizePlace?: string;
  enableYear: number;
}

export default function MyYearPicker(
  {
    yearSelected,
    hideValueOnFirstRender = false,
    isMini = false,
    placeholder,
    fontSizePlace = "text-14-20 md:text-16-24",
    setSelectedYear,
    setAnchorElement,
    setValueDisplay,
    valueDisplay,
    enableYear,
  }: ITestDateProps) {
  const t = useTranslations()
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  const [isTouched, setIsTouched] = React.useState(hideValueOnFirstRender);
  const [startYear, setStartYear] = React.useState(
    enableYear - 7
  );

  return (
    <div className="w-full">
      <div
        onClick={(e) => {
          handleClick(e as any);
        }}
        className={`border-blue-200 border font-inter-400 flex ${isMini
          ? ""
          : "bg-blue-100 rounded flex justify-between items-center"
          } p-1`}
      >
        <div className="flex-1">
          <input
            value={valueDisplay !== "Mặc định" ? yearSelected : ""}
            onChange={() => {
            }}
            placeholder={placeholder || t('IDS_SELECT_DATE')}
            className={`outline-none border-blue-200 rounded-l-[4.5px] md:text-16-24 ${fontSizePlace} font-inter-400  placeholder:text-gray-88 placeholder:font-inter-400 w-full ${isMini ? "" : "bg-blue-100 md:px-4 md:py-2 px-2 py-1"
              } `}
          />
        </div>

        <div className={`${isMini ? "" : "md:px-4 md:py-2 px-2 py-1"} flex items-center`}>
          <Image
            width={24}
            height={24}
            src={isTouched ? CalendarBlack.src : CalendarGray.src}
            alt=""
            className={"text-black fill-gray-100 cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px] "}
          />
        </div>
      </div>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        anchorPosition={{
          top: 100,
          left: 120,
        }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{
          '& .MuiPaper-root': { marginTop: "2px", marginBottom: "2px" }
        }}
      >
        <div className="">
          <div
            style={{ boxShadow: "0px -1px 0px 0px #F0F0F0 inset" }}
            className="rounded-tl-2 rounded-tr-2 rounded-bl-0 rounded-br-0"
          >
            <div className="h-[40px] justify-between border-b-2 flex items-center font-inter-400 text-14-22 p-2">
              <Image
                onClick={() => {
                  setStartYear(startYear - 20);
                }}
                src={HeaderPrev.src}
                width={24}
                height={24}
                alt=""
                className={"cursor-pointer"}
              />
              <p>{yearSelected}</p>
              <Image
                onClick={() => {
                  setStartYear(startYear + 20);
                }}
                src={HeaderNext.src}
                width={24}
                height={24}
                alt=""
                className={"cursor-pointer"}
              />
            </div>
            <div className="grid grid-cols-4 p-[19px] md:p-[20.5px] md:gap-x-[14px] gap-x-6 gap-y-10">
              {showEvery20years(startYear).map((item, index) => {
                const isSelectedYear = item == yearSelected;
                return (
                  <div
                    key={index}
                    onClick={() => {
                      if (item <= enableYear) {
                        setSelectedYear(item);
                        setAnchorEl(null);
                        setAnchorElement(null);
                        setValueDisplay(`Năm ${item}`);
                        setIsTouched(true)
                      }
                    }}
                    className={clsx(
                      isSelectedYear ?
                        "bg-[#4D67FF] text-white hover:bg-[#4D67FF] rounded hover:text-white text-center cursor-pointer"
                        : item > enableYear ?
                          "text-[#D1D1D1]"
                          : "hover:bg-[#4D67FF] rounded hover:text-white text-center cursor-pointer",
                      `font-inter-500 text-14-20  px-2`
                    )}
                  >
                    {item}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </Popover>
    </div>
  );
}
