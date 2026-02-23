import { Divider } from "@mui/material";
import * as React from "react";
import BookmarkSimple from "@mfc/assests/icons/BookmarkSimple.svg";
import CalendarBlank from "@mfc/assests/icons/CalendarBlank.svg";
import Clock from "@mfc/assests/icons/Clock.svg";
import ClockPink from "@mfc/assests/icons/Clock.svg";
import { useTranslations } from "next-intl";

export interface INoteCalendarProps {}

export function NoteCalendar(props: INoteCalendarProps) {
  const t = useTranslations();
  return (
    <div className="w-56 h-[100px] p-3 bg-white rounded-lg shadow border border-sec-2 justify-center items-center inline-flex">
      <div className="flex-col justify-start items-start gap-2 inline-flex">
        <div className="justify-between items-start gap-10 flex w-full">
          <div className="text-sec-2 text-14-20 font-inter-500 leading-tight tracking-tight">
            {t("IDS_DAILY_ENGLISH")}
          </div>
          <div className="justify-center items-center flex">
            <img src={CalendarBlank.src} alt="" />
          </div>
        </div>
        <div className="w-[200px] h-[0px] border border-neutral-100"></div>
        <div className="justify-start items-center gap-1 inline-flex">
          <div className="w-4 h-4 justify-center items-center flex">
            <div className="w-4 h-4 relative flex justify-end">
              <img src={BookmarkSimple.src} alt="" />
            </div>
          </div>
          <div className="text-black font-inter-400 text-12-16 leading-none tracking-tight">
            {t("IDS_SESSIONS_COUNT")}
          </div>
        </div>
        <div className="justify-start items-center gap-1 inline-flex">
          <div className="w-4 h-4 justify-center items-center flex">
            <div className="w-4 h-4 relative">
              <img src={Clock.src} alt="" />
            </div>
          </div>
          <div className="text-black font-inter-400 text-12-16 leading-none tracking-tight">
            {t("IDS_CLASS_DURATION_60")}
          </div>
        </div>
      </div>
    </div>
  );
}
