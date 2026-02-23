import { formatTime, isValidTimeFormat } from "@mfc/helpers/utils/calendar";
import { Popover, useMediaQuery, useTheme } from "@mui/material";
import * as React from "react";
import { customDate, doListsOverlap } from "@mfc/helpers/utils/validate";
import Image from "next/image";
import ClockBasic from "@mfc/assests/icons/ClockBasic.svg";
import { isEmpty } from "@mfc/helpers/utils/common";

export interface ITimePickerProps {
  dataItem: any;
  dataAttribute: any;
  onChangeScheduleDayTimePicker: any;
  fontSizePlace?: string;
  label?: React.ReactNode | React.ReactElement;
  attribute: string;
  disabled?: boolean;
  indexItem: number;
  indexScheduleDays: number;
}

export function CustomTimePickerComponent(props: ITimePickerProps) {
  const { indexItem, indexScheduleDays, disabled, dataItem, dataAttribute, onChangeScheduleDayTimePicker, fontSizePlace = "text-8-10", label, attribute } = props;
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

  //so sánh giờ starttime và endtime
  const compareTimeHour = (hour: any) => {
    if (attribute === "endTime") {
      if (dataItem['startTime']?.hour <= hour) {
        return true;
      }
      return false;
    }
    if (attribute === "startTime") {
      if (dataItem['endTime']?.hour >= hour) {
        return true;
      }
      return false;
    }
    return false;
  };

  //so sánh phút starttime và endtime
  const compareTimeMinute = (minute: any) => {
    if (attribute === "endTime") {
      if (dataItem['startTime']?.hour < dataItem['endTime']?.hour) {
        return true;
      }
      if (dataItem['startTime']?.hour == dataItem['endTime']?.hour) {
        if (dataItem['startTime']?.minute <= minute) {
          return true;
        }
        return false;
      }
    }
    if (attribute === "startTime") {
      if (dataItem['startTime']?.hour < dataItem['endTime']?.hour) {
        return true;
      }
      if (dataItem['startTime']?.hour == dataItem['endTime']?.hour) {
        if (dataItem['endTime']?.minute >= minute) {
          return true;
        }
        return false;
      }
    }
    return false;
  };

  // function customDate(hour: number, minute: number) {
  //   const now = new Date();
  //   return new Date(now.getFullYear(), now.getMonth(), now.getDay(), hour, minute);
  // }
  // function doDateRangesOverlap(range1Start: any, range1End: any, range2Start: any, range2End: any) {
  //   return range1Start <= range2End && range2Start <= range1End;
  // };
  // function doListsOverlap(range1Start: any, range1End: any, list: Array<any>) {
  //   const convertList = [...list];
  //   if (convertList && convertList.length) {
  //     for (const range2 of convertList.splice(idxSub, 1)) {
  //       const range2Start = customDate(range2['startTime'].hour, range2['startTime'].minute);
  //       const range2End = customDate(range2['endTime'].hour, range2['endTime'].minute);

  //       if (doDateRangesOverlap(range1Start, range1End, range2Start, range2End)) {
  //         return true; // Overlap found
  //       }
  //     }
  //   }
  //   return false; // No overlap found
  // }

  // React.useEffect(() => {
  //   if (dataAttribute.valueTimeString) {
  //     const isValid = isValidTimeFormat(dataAttribute.valueTimeString);
  //     if (isValid) {
  //       const [hour, minute] = dataAttribute.valueTimeString.split(":");
  //       onChangeScheduleDayTimePicker(indexItem, indexScheduleDays, attribute, hour, minute, );
  //     } else {
  //     }
  //   }
  // }, [dataAttribute.valueTimeString]);
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down(768));

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  return (
    <div className="flex flex-col gap-2 flex-1">
      <div className="text-14-20 lg:text-16-24 font-inter-500">
        {label ? label : null}
      </div>
      <div
        className={`flex ${disabled ? "bg-disabled border-gray-1D" : "bg-blue-100 border-blue-200"} justify-between items-center border font-inter-400 rounded h-9 lg:h-10`}
        onClick={(e) => {
          if (!disabled) {
            handleClick(e as any);

          }
        }}
      >
        <input
          placeholder="00:00"
          value={dataAttribute?.valueTimeString || ""}
          onBlur={(e) => { }}
          onChange={() => { }}
          disabled={disabled}
          className={`outline-none w-full ${disabled ? "bg-disabled text-gray-5c5c5c" : "bg-blue-100"} rounded ${fontSizePlace} text-14-20 lg:text-16-24 px-3 lg:px-4 lg:min-w-[109px]`}
        />
        {
          !disabled
            ? <Image
              src={ClockBasic.src}
              width={24}
              height={24}
              alt=""
              className={
                "text-black fill-gray-100 cursor-pointer w-[20px] h-[20px] mr-3 md:mr-4"
              }
              onClick={(e) => {
                handleClick(e as any);
              }}
            />
            : null
        }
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
        sx={{
          "& .MuiPaper-root": { marginTop: "12px", marginBottom: "12px" },
        }}
      >
        <div className="grid grid-cols-2 overflow-hidden h-[224px]  ">
          <div className="overflow-auto h-[224px]">
            {hoursArray.map((hour, index) => (
              <p
                key={index}
                onClick={() => {
                  // let check = doListsOverlap(
                  // //   customDate(subAttribute === "startTime" ? Number(hour) : dataItem["startTime"].hour, dataItem["startTime"].minute),
                  // //   customDate(subAttribute === "endTime" ? Number(hour) : dataItem["endTime"].hour, dataItem["endTime"].minute),
                  // //   listData,
                  // //   idxSub
                  // // );

                  // validate[attribute][`${idxSub}overlap`] = {
                  //   isError: check,
                  //   message: check ? "Khoảng thời gian trống bị lặp, vui lòng chọn khoảng thời gian khác." : "",
                  //   checkRules: true,
                  // };
                  // setValidate({
                  //   ...validate,
                  // });
                  onChangeScheduleDayTimePicker(indexItem, indexScheduleDays, attribute, hour);
                  // setData((prev: any) => {
                  //   prev[attribute][idxSub] = {
                  //     ...prev[attribute][idxSub],
                  //     [subAttribute]: {
                  //       ...prev[attribute][idxSub][subAttribute],
                  //       hour: Number(hour),
                  //       valueTimeString: formatTime(
                  //         Number(hour),
                  //         Number(prev[attribute][idxSub][subAttribute].minute) || 0
                  //       ),
                  //     }
                  //   }
                  //   return {
                  //     ...prev,
                  //   };

                  // });

                }}
                className={`hover:bg-[#4D67FF] hover:text-white cursor-pointer px-[14px] ${Number(hour) === Number(dataAttribute?.hour) ? "bg-[#4D67FF] text-white" :
                  compareTimeHour(hour) ? "" : ""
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
                  // let check = doListsOverlap(
                  //   customDate(dataItem["startTime"].hour, subAttribute === "startTime" ? Number(minute) : dataItem["startTime"].minute),
                  //   customDate(dataItem["endTime"].hour, subAttribute === "endTime" ? Number(minute) : dataItem["endTime"].minute),
                  //   listData,
                  //   idxSub
                  // );

                  // validate[attribute][`${idxSub}overlap`] = {
                  //   isError: check,
                  //   message: check ? "Khoảng thời gian trống bị lặp, vui lòng chọn khoảng thời gian khác." : "",
                  //   checkRules: true,
                  // };
                  // setValidate({
                  //   ...validate,
                  // });
                  onChangeScheduleDayTimePicker(indexItem, indexScheduleDays, attribute, null, minute);
                  handleClose();
                }}
                className={`hover:bg-[#4D67FF] hover:text-white cursor-pointer px-[14px] ${Number(minute) === Number(dataAttribute.minute) ? "bg-[#4D67FF] text-white"
                  :
                  ""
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
