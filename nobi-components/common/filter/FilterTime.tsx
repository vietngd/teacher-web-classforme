import { Popover } from "@mui/material";
import { MyDatePicker } from "@mfc/nobi-components/common/input/MyDatePicker";
import { useEffect, useState } from "react";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import Image from "next/image";
import IcFilter from "@mfc/assests/icons/ic_filter.svg";
import { format, subDays } from "date-fns";
import { showDatePicker } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

export interface TimeRangeProps {
  fromDate: Date | undefined;
  toDate: Date | undefined;
}

interface Props {
  timeRange: TimeRangeProps;
  setTimeRange: Function;
  title?: string;
}

export const FilterTime = ({ timeRange, setTimeRange, title }: Props) => {
  const t = useTranslations();
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const [value, setValue] = useState(title || t("IDS_FILTER_BY_DATE"));
  const [hideValue, setHideValue] = useState(true);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className={"w-full md:w-[248px] h-[36px] md:h-[40px]"}>
      <button
        onClick={handleClick}
        className="w-full md:w-[248px] h-[36px] md:h-[40px]"
      >
        <div className="text-primary font-inter-500 px-3 md:px-4 py-2 rounded border border-blue-300 bg-blue-100 flex justify-between h-[36px] md:h-[40px]">
          <p className="md:text-16-24 text-14-20">{value}</p>
          <Image alt="" src={IcFilter.src} width={16} height={16} />
        </div>
      </button>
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
          "& .MuiPaper-root": {
            width: isMobile ? "100%" : "auto",
            marginTop: "12px",
            marginBottom: "12px",
          },
        }}
      >
        <div className=" font-inter-500 rounded border w-full md:w-[324px] py-2">
          <div className="px-4 pt-2 md:text-16-24 text-14-20">
            {t("IDS_DATE_OPTIONS")}
          </div>
          <div className="px-4 py-2 flex flex-row gap-2 w-full md:w-[324px]">
            <MyDatePicker
              isMini={true}
              onChange={(date) => {
                setTimeRange((prev: any) => {
                  return {
                    toDate: prev?.toDate || new Date(),
                    fromDate: date,
                  };
                });
                setValue(showDatePicker(date, timeRange?.toDate || new Date()));
                setHideValue(false);
              }}
              hideValue={hideValue}
              setHideValue={setHideValue}
              value={timeRange?.fromDate}
              placeholder={t("IDS_START_DATE")}
              beforeDate={timeRange?.toDate || new Date()}
            />
            <MyDatePicker
              isMini={true}
              onChange={(date) => {
                setTimeRange((prev: any) => {
                  return {
                    fromDate: prev?.fromDate || new Date(),
                    toDate: date,
                  };
                });
                setValue(
                  showDatePicker(timeRange?.fromDate || new Date(), date)
                );
                setHideValue(false);
              }}
              hideValue={hideValue}
              setHideValue={setHideValue}
              value={timeRange?.toDate}
              placeholder={t("IDS_END_DATE")}
              afterDate={
                timeRange?.fromDate
                  ? subDays(timeRange.fromDate, 1)
                  : new Date()
              }
              beforeDate={new Date()}
            />
          </div>
        </div>
      </Popover>
    </div>
  );
};
