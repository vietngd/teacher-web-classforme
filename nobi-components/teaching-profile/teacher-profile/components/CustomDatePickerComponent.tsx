import CalendarBlue from "@mfc/assests/icons/CalendarBlue.svg";
import CalendarGray from "@mfc/assests/icons/CalendarGray.svg";
import CaretDownFill from "@mfc/assests/icons/CaretDownFill.svg";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import HeaderNext from "@mfc/assests/icons/header-super-next-btn.svg";
import HeaderPrev from "@mfc/assests/icons/header-super-prev-btn.svg";
import {
  DateTimeFormat,
  DayInCalendar,
  daysOfWeekMini,
} from "@mfc/helpers/constants/constants";
import {
  isValidDateString,
  showEvery20years,
} from "@mfc/helpers/utils/calendar";
import { Popover, TextField, useMediaQuery, useTheme } from "@mui/material";
import * as dateFns from "date-fns";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import Image from "next/image";
import * as React from "react";
export interface ITestDateProps {
  value?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  fontSizePlace?: string;
  beforeDate?: Date;
  afterDate?: Date;
  hideValue?: boolean;
  setHideValue?: any;
  padding?: string;
  disabled?: boolean;
}
const monthList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const fixedRows = Array(6).fill(0);

export function CustomDatePickerComponent({
  value,
  beforeDate,
  afterDate,
  onChange = (date) => { },
  placeholder,
  fontSizePlace = "text-14-20 lg:text-16-24",
  hideValue,
  setHideValue,
  disabled,
  //   padding = "lg:px-4 lg:py-2 px-2 py-1",
}: ITestDateProps) {
  const t = useTranslations()
  const [selectedDay, setSelectedDay] = React.useState<Date | undefined>(
    value || undefined
  );
  const [showDay, setShowDay] = React.useState<Date>(value || new Date());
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
  const firstDay = dateFns.startOfMonth(showDay);
  const lastDay = dateFns.lastDayOfMonth(showDay);
  const startDate = dateFns.startOfWeek(firstDay, { weekStartsOn: 1 });
  const endDate = dateFns.lastDayOfWeek(lastDay, { weekStartsOn: 1 });
  const totalDate = dateFns.eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const calendarGridDayObjects = totalDate.map((date) => {
    return {
      dayOfMonth: dateFns.getDate(date),
      dateString: format(date, DateTimeFormat.YEAR_MONTH_DAY),
      isBeforeDate: beforeDate ? dateFns.isBefore(date, beforeDate) : null,
      isAfterDate: afterDate ? dateFns.isAfter(date, afterDate) : null,
    };
  });
  const [show, setShow] = React.useState<"full" | "year" | "month">("full");

  const handleNextMonth = () => {
    setShowDay(dateFns.addMonths(showDay, 1));
  };

  const handlePrevMonth = () => {
    setShowDay(dateFns.subMonths(showDay, 1));
  };

  const [startYear, setStartYear] = React.useState(
    dateFns.getYear(showDay) - 7
  );
  const [valueString, setValueString] = React.useState("");

  React.useEffect(() => {
    setValueString(
      selectedDay ? format(selectedDay, DateTimeFormat.DAY_MONTH_YEAR) : ""
    );
  }, [selectedDay]);
  React.useEffect(() => {
    if (hideValue) {
      setValueString("");
    }
  }, [hideValue]);

  React.useEffect(() => {
    setSelectedDay(value);
    setShowDay(value || new Date());
  }, [value]);
  return (
    <div className="flex-1">
      <div
        onClick={(e) => {
          if (!disabled) {
            handleClick(e as any);

          }
        }}
        className={`${disabled ? "border-gray-1D bg-disabled" : "border-blue-200 bg-blue-100"} h-[36px] lg:h-[40px] px-4 py-3 border font-inter-400 flex rounded flex justify-between items-center`}
      >
        <div className="flex-1">
          <input
            value={valueString}
            onChange={() => { }}
            disabled={disabled}
            placeholder={placeholder || t('IDS_SELECT_DATE')}
            className={`${disabled ? "border-gray-1D bg-disabled text-gray-5c5c5c" : "border-blue-200 bg-blue-100"} outline-none rounded-l-[4.5px] text-14-20 lg:text-16-24 font-inter-400 w-full placeholder:text-14-20 placeholder:lg:text-16-24 placeholder:text-gray-1 placeholder:font-inter-400`}
          />
        </div>

        <div
          className={"pl-1 flex items-center"}
        >
          <Image
            width={20}
            height={20}
            src={disabled ? CalendarGray.src : CalendarBlue.src}
            alt=""
            className={
              "text-black fill-gray-1 cursor-pointer w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] "
            }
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
          left: 100,
        }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{
          "& .MuiPaper-root": { marginTop: "12px", marginBottom: "12px" },
        }}
      >
        <div className="">
          {show === "full" && (
            <div className=" shadow-lg ">
              <div className="grid grid-cols-2 px-2">
                <div className="flex items-center justify-between cursor-pointer">
                  <Image
                    onClick={handlePrevMonth}
                    alt="back"
                    src={CaretLeft.src}
                    width={24}
                    height={24}
                  />
                  <div
                    style={{
                      boxShadow: "0px 1px 1px 0px rgba(0, 14, 51, 0.05)",
                    }}
                    className="flex gap-1 px-3 py-[10px] my-3 cursor-pointer"
                    onClick={() => {
                      setShow("month");
                    }}
                  >
                    <p className="font-inter-700 text-16-24">
                      {t('IDS_MONTH')} {""} {dateFns.getMonth(showDay) + 1}
                    </p>
                    <Image
                      alt="caret-down"
                      src={CaretDownFill.src}
                      width={12}
                      height={12}
                    />
                  </div>
                </div>
                <div className="flex items-center flex-row-reverse justify-between cursor-pointer">
                  <Image
                    onClick={handleNextMonth}
                    alt="next"
                    src={CaretRight.src}
                    width={24}
                    height={24}
                  />
                  <div
                    style={{
                      boxShadow: "0px 1px 1px 0px rgba(0, 14, 51, 0.05)",
                    }}
                    onClick={() => {
                      setShow("year");
                    }}
                    className="px-3 py-[10px] rounded-lg flex gap-1 "
                  >
                    <p className="font-inter-700 text-16-24">
                      {dateFns.getYear(showDay)}
                    </p>
                    <Image
                      alt="caret-down"
                      src={CaretDownFill.src}
                      width={12}
                      height={12}
                    />
                  </div>
                </div>
              </div>
              <div className="">
                <table className="">
                  <thead>
                    <tr>
                      {daysOfWeekMini.map((day, index) => (
                        <th className="" key={index}>
                          <p className="font-inter-500 text-16-24">{day}</p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {fixedRows.map((_, rowIndex) => {
                      const columns = calendarGridDayObjects.slice(
                        rowIndex * 7,
                        rowIndex * 7 + 7
                      );

                      return (
                        <tr key={rowIndex} className="">
                          {columns.map((dayDate: DayInCalendar, index) => {
                            const isSelectedDay = !selectedDay
                              ? format(
                                new Date(),
                                DateTimeFormat.YEAR_MONTH_DAY
                              ) === dayDate.dateString
                              : selectedDay
                                ? format(
                                  selectedDay,
                                  DateTimeFormat.YEAR_MONTH_DAY
                                ) === dayDate.dateString
                                : false;
                            let clickable = true;
                            if (
                              dayDate.isBeforeDate === false ||
                              dayDate.isAfterDate === false
                            ) {
                              clickable = false;
                            }
                            return (
                              <td
                                key={index}
                                onClick={() => {
                                  if (!clickable) return;
                                  const isValid = isValidDateString(
                                    dayDate.dateString
                                  );
                                  const date = isValid
                                    ? new Date(dayDate.dateString)
                                    : new Date();
                                  setSelectedDay(date);
                                  onChange && onChange(date);
                                  setAnchorEl(null);
                                }}
                                style={{
                                  boxShadow:
                                    "0px 1px 1px 0px rgba(0, 14, 51, 0.05)",
                                }}
                                className={`w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-lg ${clickable
                                  ? "cursor-pointer hover:bg-[#4D67FF] hover:text-white"
                                  : "text-gray-400"
                                  } ${isSelectedDay
                                    ? "bg-[#4D67FF] text-white "
                                    : ""
                                  } ${dayDate.isCurrentMonth ? "" : " "}`}
                              >
                                <p className={`text-center`}>
                                  {dayDate.dayOfMonth}
                                </p>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {show == "month" && (
            <div
              style={{ boxShadow: "0px -1px 0px 0px #F0F0F0 inset" }}
              className="rounded-tl-2 rounded-tr-2 rounded-bl-0 rounded-br-0"
            >
              <div className="h-[40px] border-b-2 flex justify-center items-center font-inter-400 text-14-22">
                <span>{t('IDS_MONTH')} {dateFns.getMonth(showDay) + 1}</span>
              </div>
              <div className="grid grid-cols-3 p-[20px] gap-10">
                {monthList.map((item, index) => {
                  const isSelectedMonth = item == dateFns.getMonth(showDay) + 1;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setShowDay(
                          new Date(
                            dateFns.getYear(showDay),
                            item - 1,
                            dateFns.getDate(showDay)
                          )
                        );
                        setShow("full");
                      }}
                      className={`font-inter-500 text-14-20 hover:bg-[#4D67FF] rounded hover:text-white p-1 ${isSelectedMonth && "bg-[#4D67FF] text-white"
                        }`}
                    >
                      {t('IDS_MONTH')} {item}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {show == "year" && (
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
                />
                <p>{dateFns.getYear(showDay)}</p>
                <Image
                  onClick={() => {
                    setStartYear(startYear + 20);
                  }}
                  src={HeaderNext.src}
                  width={24}
                  height={24}
                  alt=""
                />
              </div>
              <div className="grid grid-cols-4 p-[20px] gap-10">
                {showEvery20years(startYear).map((item, index) => {
                  const isSelectedYear = item == dateFns.getYear(showDay);
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setShowDay(
                          new Date(
                            item,
                            dateFns.getMonth(showDay) - 1,
                            dateFns.getDate(showDay)
                          )
                        );
                        setShow("full");
                      }}
                      className={`font-inter-500 text-14-20 hover:bg-[#4D67FF] px-2 rounded hover:text-white text-center cursor-pointer ${isSelectedYear && "bg-[#4D67FF] text-white "
                        }`}
                    >
                      {item}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </Popover>
    </div>
  );
}
