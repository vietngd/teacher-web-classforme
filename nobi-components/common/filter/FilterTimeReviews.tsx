import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { isEmpty, showDatePicker } from "@mfc/helpers/utils/common";
import { MyDatePicker } from "@mfc/nobi-components/common/input/MyDatePicker";
import { Popover } from "@mui/material";
import { subDays, endOfDay } from "date-fns";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export interface TimeRangeProps {
  startTime: Date | undefined;
  endTime: Date | undefined;
}

interface Props {
  timeRange: TimeRangeProps;
  setTimeRange: Function;
  title?: string;
}

export const FilterTimeReviews = ({
  timeRange,
  setTimeRange,
  title,
}: Props) => {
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

  useEffect(() => {
    if (isEmpty(timeRange?.startTime)) {
      setValue(title || t("IDS_FILTER_BY_DATE"));
    }
  }, [timeRange]);

  return (
    <div className={" md:min-w-[184px] h-[36px] md:h-[40px]"}>
      <button
        onClick={handleClick}
        className="md:min-w-[184px] h-[36px] md:h-[40px]"
      >
        <div className="text-primary font-inter-500 px-3 md:px-4 py-2 sm:gap-6 rounded border border-blue-300 bg-blue-100 flex items-center justify-between h-[36px] md:h-[40px]">
          <p className="md:text-16-24 text-14-20">{value}</p>
          <svg
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.4624 0.806253C11.4241 0.715252 11.3598 0.63761 11.2775 0.58311C11.1952 0.528611 11.0986 0.499694 10.9999 0.500002H0.999854C0.901141 0.499694 0.804546 0.528611 0.722241 0.58311C0.639936 0.63761 0.575605 0.715252 0.537354 0.806253C0.501331 0.898608 0.492193 0.999275 0.510995 1.09661C0.529798 1.19394 0.575774 1.28396 0.643604 1.35625L5.6436 6.35625C5.73917 6.44866 5.86691 6.50032 5.99985 6.50032C6.1328 6.50032 6.26053 6.44866 6.3561 6.35625L11.3561 1.35625C11.4239 1.28396 11.4699 1.19394 11.4887 1.09661C11.5075 0.999275 11.4984 0.898608 11.4624 0.806253Z"
              fill="#252EAE"
            />
          </svg>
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
            marginTop: "0px",
            marginBottom: "12px",
          },
        }}
      >
        <div className=" font-inter-500 rounded border w-full md:w-[324px] py-2">
          <div className="px-4 py-2 flex flex-row gap-2 w-full md:w-[324px]">
            <MyDatePicker
              isMini={true}
              onChange={(date) => {
                setTimeRange((prev: any) => {
                  return {
                    ...prev,
                    endTime: prev?.endTime || new Date(),
                    startTime: date,
                  };
                });
                setValue(
                  showDatePicker(date, timeRange?.endTime || new Date())
                );
                setHideValue(true);
              }}
              hideValue={hideValue}
              setHideValue={setHideValue}
              value={timeRange?.startTime}
              placeholder={t("IDS_START_DATE")}
              beforeDate={timeRange?.endTime || new Date()}
            />
            <MyDatePicker
              isMini={true}
              onChange={(date) => {
                const endOfSelectedDay = endOfDay(date);
                setTimeRange((prev: any) => {
                  return {
                    ...prev,
                    startTime: prev?.startTime || new Date(),
                    endTime: endOfSelectedDay,
                  };
                });
                setValue(
                  showDatePicker(
                    timeRange?.startTime || new Date(),
                    endOfSelectedDay
                  )
                );
                setHideValue(true);
              }}
              hideValue={hideValue}
              setHideValue={setHideValue}
              value={timeRange?.endTime}
              placeholder={t("IDS_END_DATE")}
              afterDate={
                timeRange?.startTime
                  ? subDays(timeRange.startTime, 1)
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
