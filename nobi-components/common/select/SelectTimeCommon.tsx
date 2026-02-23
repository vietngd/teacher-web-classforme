// import { MyDatePicker } from "../input/MyDatePicker";
// import { subDays } from "date-fns";
// import { showDatePicker } from "@mfc/helpers/utils/common";
import React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Dayjs } from 'dayjs';
import { useTranslations } from 'next-intl';
// import clsx from "clsx";

export interface ISelectTimeCommonProps {
  date: Dayjs;
  onChange: any;
  // value: string;
  // setValue: any;
  // setAnchorEl: any;
  // time: any;
  // setTime: any;
  // hideValue: boolean;
  // setHideValue: any;
  // pickTime: any,
  // setPickTime: Function;
}

export function SelectTimeCommon({
  date,
  onChange,
  // value,
  // setValue,
  // setAnchorEl,
  // time,
  // setTime,
  // hideValue,
  // setHideValue,
  // pickTime,
  // setPickTime
}: ISelectTimeCommonProps) {
  // const selectOption = [
  // "Tuần này",
  // "7 ngày trước",
  // "Tháng này",
  // "30 ngày trước",
  // "Tất cả",
  // ];
  const t = useTranslations();
  return (
    <div className=" font-inter-500 rounded border w-full md:w-[324px]">
      {/* {selectOption.map((item, index) => {
        const isSelected = item === value;
        return (
          <div
            key={index}
            onClick={() => {
              setValue(item);
              setAnchorEl(null);
            }}
            className={clsx(
              `hover:text-primary hover:bg-blue-ribbon-100 px-4 py-2 text-black md:text-16-24 text-14-20`,
              isSelected ? "bg-blue-ribbon-100 text-primary" : ""
            )}
          >
            {item}
          </div>
        );
      })} */}
      <div className="px-4 py-2 md:text-16-24 text-14-20">{t("IDS_OPTIONS")} </div>
      <div className="px-4 py-2 flex flex-row gap-2 w-full md:w-[324px]">
        {/* <MyDatePicker
          isMini={true}
          onChange={(date) => {
            setPickTime((prev: any) => {
              return {
                toDate: prev?.toDate || new Date(),
                fromDate: date,
              };
            });
            setValue(
              showDatePicker(date, pickTime?.toDate || new Date())
            );
            setHideValue(false);
          }}
          hideValue={hideValue}
          setHideValue={setHideValue}
          value={pickTime?.fromDate}
          placeholder="Ngày bắt đầu"
          // beforeDate={pickTime?.toDate ? subDays(pickTime?.toDate,1) :  new Date()}
          beforeDate={pickTime?.toDate ? pickTime?.toDate : new Date()}
        /> */}
        {/* <MyDatePicker
          isMini={true}
          onChange={(date) => {
            setPickTime((prev: any) => {
              return {
                fromDate: prev?.fromDate || new Date(),
                toDate: date,
              };
            });
            setValue(
              showDatePicker(pickTime?.fromDate || new Date, date)
            );
            setHideValue(false);
          }}
          hideValue={hideValue}
          setHideValue={setHideValue}
          value={pickTime?.toDate}
          placeholder="Ngày kết thúc"
          afterDate={pickTime?.fromDate ? subDays(pickTime.fromDate, 1) : new Date()}
          beforeDate={new Date()}
        /> */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label=""
            views={['year', 'month']}
            format="MM/YYYY"
            slotProps={{
              textField: { placeholder: t("IDS_MONTH_YEAR"), disabled: true },
            }}
            // maxDate={new Date()}
            value={date}
            onChange={onChange}
            disableFuture
            className="bg-blue-100 w-full"
            sx={{
              "& .MuiOutlinedInput-root": {
                padding: "8x",
                borderRadius: "4px",
                "& fieldset": {
                  borderColor: "#C2D7FF !important",
                },
                "&:hover fieldset": {
                  borderColor: "#C2D7FF !important",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#C2D7FF !important",
                },
                "&.Mui-disabled": {
                  color: "black",
                  ":-webkit-text-fill-color": "black",
                },
              },
              "& .MuiOutlinedInput-input": {
                padding: "8px",
                "&.Mui-disabled": {
                  color: "black",
                  ":-webkit-text-fill-color": "black",
                  // backgroundColor: "red",
                },
              },
            }}
          />
        </LocalizationProvider>
      </div>
    </div>
  );
}
