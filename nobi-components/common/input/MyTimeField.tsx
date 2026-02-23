import ClockBasic from "@mfc/assests/icons/ClockBasic.svg";
import { formatTime, isValidTimeFormat } from "@mfc/helpers/utils/calendar";
import {
  IconButton,
  InputAdornment,
  Popover,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import * as React from "react";

export interface IMyTimeFieldProps {
  data: any;
  setData: any;
}

export function MyTimeField({ data, setData }: IMyTimeFieldProps) {
  const t = useTranslations();
  const hoursArray = Array.from({ length: 24 }, (_, index) =>
    index.toString().padStart(2, "0")
  );
  const minutesArray = Array.from({ length: 60 }, (_, index) =>
    index.toString().padStart(2, "0")
  );
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const [valueString, setValueString] = React.useState<string>(
    formatTime(data.hour , data.minute)
  );
  React.useEffect(() => {
    setValueString(formatTime(data.hour, data.minute));
  }, [data]);
  const [isNew, setIsNew] = React.useState(true);

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(768));

  return (
    <div className="flex flex-col gap-2">
      <p className="md:text-16-24 text-8-10 font-inter-500">
        {t("IDS_TIME")}
        <span className="ml-1 text-[#EC3A39]">*</span>
      </p>
      <div className="flex bg-blue-100 justify-between border-blue-200 border font-inter-400 rounded md:px-4 md:py-2">
        <input
          value={valueString}
          onBlur={(e) => {
            const isValid = isValidTimeFormat(e.target.value);
            if (isValid) {
              const [hour, minute] = e.target.value.split(":");
              setData((prev: any) => {
                return { ...prev, hour: Number(hour), minute: Number(minute) };
              });

              setValueString(formatTime(Number(hour), Number(minute)));
            } else {
              setData((prev: any) => {
                return { ...prev, hour: 0, minute: 0 };
              });

              setValueString(formatTime(0, 0));
            }
          }}
          onChange={(e) => {
            setValueString(e.target.value);
          }}
          onFocus={() => {
            setIsNew(false);
          }}
          className={`${
            isNew ? "text-[#B0B0B0]" : ""
          } outline-none bg-blue-100`}
        />
        <Image
          src={ClockBasic.src}
          width={isMobile ? 14 : 24}
          height={isMobile ? 14 : 24}
          alt=""
          onClick={(e) => {
            handleClick(e as any);
          }}
          className="cursor-pointer"
        />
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
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <div className="grid grid-cols-2 overflow-hidden h-[224px]  ">
          <div className="overflow-auto h-[224px]">
            {hoursArray.map((hour, index) => (
              <p
                key={index}
                onClick={() => {
                  setData((prev: any) => {
                    return { ...prev, hour: Number(hour) };
                  });
                  setIsNew(false);

                  setValueString(formatTime(Number(hour), data.minute));
                }}
                className={`hover:bg-[#4D67FF] px-[14px] hover:text-white cursor-pointer ${
                  Number(hour) === data.hour && "bg-[#4D67FF] text-white"
                }`}
              >
                {hour}
              </p>
            ))}
          </div>
          <div className="overflow-auto h-[224px]">
            {minutesArray.map((minute, index) => (
              <p
                key={index}
                onClick={() => {
                  setData((prev: any) => {
                    return { ...prev, minute: Number(minute) };
                  });
                  setIsNew(false);
                  setValueString(formatTime(data.hour, Number(minute)));
                  handleClose();
                }}
                className={`hover:bg-[#4D67FF] px-[14px] hover:text-white cursor-pointer ${
                  Number(minute) === data.minute && "bg-[#4D67FF] text-white"
                }`}
              >
                {minute}
              </p>
            ))}
          </div>
        </div>
      </Popover>
    </div>
  );
}
