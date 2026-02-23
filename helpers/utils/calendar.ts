import {
  addMonths,
  format,
  getDay,
  getDaysInMonth,
  parseISO,
  subDays,
  subMonths,
} from "date-fns";
import { DateTimeFormat } from "@mfc/helpers/constants/constants";

export function getNumberOfDaysInMonth(year: number, month: number) {
  return getDaysInMonth(new Date(`${year}-${month}-01`));
}

export type DayInCalendar = {
  dateString: string;
  dayOfMonth: number;
  isNextMonth?: boolean;
  isCurrentMonth?: boolean;
  isPreviousMonth?: boolean;
};

export function createDaysForCurrentMonth(
  year = 2023,
  month = 5
): DayInCalendar[] {
  return [...Array(getNumberOfDaysInMonth(year, month))].map((_, index) => {
    return {
      dateString: format(
        new Date(`${year}-${month}-${index + 1}`),
        DateTimeFormat.YEAR_MONTH_DAY
      ),
      dayOfMonth: index + 1,
      isCurrentMonth: true,
    };
  });
}

export function createDaysForPreviousMonth(
  year: number,
  month: number,
  currentMonthDays: DayInCalendar[]
): DayInCalendar[] {
  const firstDayOfTheMonthWeekday =
    getWeekday(currentMonthDays[0].dateString) - 1;
  const previousMonth = subMonths(new Date(`${year}-${month}-01`), 1);

  const visibleNumberOfDaysFromPreviousMonth =
    firstDayOfTheMonthWeekday >= 0 ? firstDayOfTheMonthWeekday : 6;

  const previousMonthLastMondayDayOfMonth = subDays(
    new Date(currentMonthDays[0].dateString),
    visibleNumberOfDaysFromPreviousMonth
  ).getDate();

  return [...Array(visibleNumberOfDaysFromPreviousMonth)].map((_, index) => {
    return {
      dateString: format(
        new Date(
          `${previousMonth.getFullYear()}-${previousMonth.getMonth() + 1}-${previousMonthLastMondayDayOfMonth + index
          }`
        ),
        DateTimeFormat.YEAR_MONTH_DAY
      ),
      dayOfMonth: previousMonthLastMondayDayOfMonth + index,
      isCurrentMonth: false,
      isPreviousMonth: true,
    };
  });
}

export function createDaysForNextMonth(
  year: number,
  month: number,
  currentMonthDays: DayInCalendar[]
): DayInCalendar[] {
  const lastDayOfTheMonthWeekday = getWeekday(
    `${year}-${month}-${currentMonthDays.length}`
  );

  const nextMonth = addMonths(new Date(`${year}-${month}-01`), 1);
  const visibleNumberOfDaysFromNextMonth = 7 - lastDayOfTheMonthWeekday;

  return [...Array(visibleNumberOfDaysFromNextMonth)].map((_, index) => {
    return {
      dateString: format(
        new Date(
          `${nextMonth.getFullYear()}-${nextMonth.getMonth() + 1}-${index + 1}`
        ),
        DateTimeFormat.YEAR_MONTH_DAY
      ),
      dayOfMonth: index + 1,
      isCurrentMonth: false,
      isNextMonth: true,
    } as DayInCalendar;
  });
}

export function getWeekday(dateString: any) {
  return getDay(new Date(dateString));
}
export const checkToday = (date: Date) => {
  const now = new Date();
  return (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
};
export const checkTomorow = (date: Date) => {
  const now = new Date();
  const tomorow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  tomorow.setDate(now.getDate() + 1);
  return (
    date.getDate() === tomorow.getDate() &&
    date.getMonth() === tomorow.getMonth() &&
    date.getFullYear() === tomorow.getFullYear()
  );
};
export const formattedTime = (dateObject: Date) => {
  const hour = dateObject.getHours();
  const minute = dateObject.getMinutes();
  const hourFormatted = hour < 10 ? `0${hour}` : hour;
  const minuteFormatted = minute < 10 ? `0${minute}` : minute;
  return `${hourFormatted}:${minuteFormatted}`;
};
export const showEvery20years = (start: number) => {
  const end = Number(start) + 19;
  const yearsArray: number[] = [];

  for (let i = start; i <= end; i++) {
    yearsArray.push(i);
  }

  return yearsArray;
};
export function formatDateTime(inputDateTime: string) {
  const parsedDateTime = parseISO(inputDateTime);
  const formattedDateTime = format(
    parsedDateTime,
    DateTimeFormat.TIME_DATE,
    {}
  );
  return formattedDateTime;
}
export function isValidDateString(dateString: string) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(dateString);
}
export function timeHandle(
  dateISOString: string,
  hour: number,
  minute: number
) {
  const dateObject = new Date(dateISOString);

  if (
    isNaN(dateObject.getTime()) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    console.error("Invalid time value");
    return;
  }

  dateObject.setHours(hour);
  dateObject.setMinutes(minute);

  const newDateISOString = dateObject.toISOString();

  return newDateISOString;
}

export function formatTime(hour?: number | null, minute?: number | null) {
  if (hour != null && minute != null) {
    const formattedHour = hour.toString().padStart(2, "0");
    const formattedMinute = minute.toString().padStart(2, "0");
    return `${formattedHour}:${formattedMinute}`;
  }
  return "";

}

export function isValidTimeFormat(input: string) {
  const timeRegex = /^(0?[0-9]|1[0-9]|2[0-3]):(0?[0-9]|[1-5][0-9])$/;
  return timeRegex.test(input);
}
export function createDateTimeWithHourAndMinute() {
  const today = new Date();
  today.setHours(0);
  today.setMinutes(0);
  today.setSeconds(0);
  today.setMilliseconds(0);
  return today.toISOString();
}
