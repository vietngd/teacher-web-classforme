import IcBirdError from "@mfc/assests/images/BirdCry.svg";
import {
  createEvent,
  deleteEvent,
  updateEvent,
} from "@mfc/helpers/api/calendar";
import {
  createDateTimeWithHourAndMinute,
  formatTime,
  isValidTimeFormat,
  timeHandle,
} from "@mfc/helpers/utils/calendar";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import dayjs from "dayjs";
import * as React from "react";
import { ButtonCommon } from "../button/Button";
import { MyDatePicker } from "../input/MyDatePicker";
import TextAreaCommon from "../input/TextAreaCommon";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import Image from "next/image";
import { TimePicker } from "../input/TimePicker";
import { IEvent } from "@mfc/helpers/interfaces/event";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { useTranslations } from "next-intl";

export interface IPopupEventProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  type?: "create" | "edit" | "delete";
  date?: Date;
  event?: IEvent;
  setFetchData: React.Dispatch<React.SetStateAction<boolean>>;
}

export function PopupEvent(props: IPopupEventProps) {
  const dispatch = useAppDispatch();
  const t = useTranslations();
  const { type, date, event, open, setOpen, setFetchData } = props;
  const [data, setData] = React.useState<any>({
    name: event?.name,
    description: event?.description,
    startAt: event?.startAt,
    hour: dayjs(event?.startAt).hour(),
    minute: dayjs(event?.startAt).minute(),
    isSelectDay: false,
    isSelectHour: false,
    valueTimeString: "",
  });
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const disableButton = React.useMemo(() => {
    return !data?.name?.trim() || !data?.isSelectDay || !data?.valueTimeString;
  }, [data]);
  React.useEffect(() => {
    if (event) {
      setData({
        name: event.name,
        description: event.description,
        startAt: event.startAt,
        isSelectDay: true,
        valueTimeString: formatTime(
          Number(dayjs(event.startAt).hour()),
          Number(dayjs(event.startAt).minute())
        ),
        hour: 0,
        minute: 0,
      });
    }
    if (!event && date) {
      setData({
        name: "",
        description: "",
        startAt: date.toISOString(),
        isSelectDay: true,
        valueTimeString: "",
        hour: 0,
        minute: 0,
      });
    }
    if (type === "create" && !date && !event) {
      setData({
        name: "",
        description: "",
        startAt: createDateTimeWithHourAndMinute(),
        isSelectDay: false,
        valueTimeString: "",
        hour: 0,
        minute: 0,
      });
    }
  }, [event, date, type]);

  const handleSubmit = async () => {
    const isValid = isValidTimeFormat(data.valueTimeString);
    if (!isValid) {
      dispatch(
        setToast({
          message: t("IDS_INVALID_TIME_FORMAT"),
          type: "error",
          show: true,
        })
      );
      return;
    }
    const body = {
      ...data,
      startAt:
        timeHandle(data?.startAt || date, data.hour | 0, data.minute | 0) ||
        new Date().toISOString(),
    };
    if (type === "create") {
      const res = await createEvent(body);
      dispatch(
        setToast({
          message: t("IDS_ADD_EVENT_SUCCESS"),
          type: "success",
          show: true,
        })
      );
      setFetchData((prev) => !prev);
      setOpen(false);
    }
    if (type === "edit") {
      if (!event?.id) return;
      const res = await updateEvent(event?.id, body);
      dispatch(
        setToast({
          message: t("IDS_EVENT_SAVED"),
          type: "success",
          show: true,
        })
      );
      setFetchData((prev) => !prev);
      setOpen(false);
    }
    if (type === "delete") {
      if (!event?.id) return;
      const res = await deleteEvent(event?.id);
      dispatch(
        setToast({
          message: t("IDS_EVENT_DELETED"),
          type: "success",
          show: true,
        })
      );
      setFetchData((prev) => !prev);
      setOpen(false);
    }
  };

  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setOpen(false);
      }}
      noBg
      open={open}
      titleCustom={
        type === "delete" ? "" :
          <p className="text-center text-primary font-inter-700 md:text-24-32 text-20-28 ">
            {type === "create" && t("IDS_ADD_EVENT")}
            {type === "edit" && t("IDS_EDIT_EVENT")}
          </p>
      }
      footer={
        <div className="flex flex-row gap-3 justify-center items-center">
          <div className="">
            <ButtonCommon
              bgOnHover="#049342"
              onClick={() => setOpen(false)}
              size="l"
              buttonType="primary"
              title={t("IDS_CANCEL")}
              disabled={false}
            />
          </div>
          <div className="">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={handleSubmit}
              size="l"
              buttonType={disableButton ? "gray" : "secondary"}
              title={
                type === "delete"
                  ? t("IDS_CONFIRM")
                  : type === "create"
                    ? t("IDS_ADD_EVENT")
                    : t("IDS_SAVE_CHANGES")
              }
              disabled={disableButton}
            />
          </div>
        </div>
      }
    >
      <div className={"w-full"}>
        {type === "delete" ? (
          <>
            <div className="flex justify-center items-center flex-col">
              <Image
                src={IcBirdError.src}
                className="md:h-[150px] md:w-[150px] h-[90px] w-[90px]"
                alt=""
                width={90}
                height={90}
              />
              <p className="font-inter-700 md:text-24-32 text-14-20 text-center mt-4 mb-1">
                {t("IDS_CONFIRM_DELETE_EVENT")}
                <p>{t("IDS_EVENT")} </p>
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-3 w-full">
              <div className="flex flex-col gap-2">
                <p className="md:text-16-24 text-12-16 font-inter-500">
                  {t("IDS_TITLE")}
                  <span className="ml-1 text-[#EC3A39]">*</span>
                </p>
                <input
                  maxLength={60}
                  className="border-blue-200 focus:outline-none border text-12-16 md:text-16-24 font-inter-400 flex-1 px-2 py-1 bg-blue-100 md:px-4 md:py-2 rounded "
                  type="text"
                  placeholder={t("IDS_ENTER_TITLE")}
                  value={data?.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  onBlur={() => setData({ ...data, name: data?.name?.trim() })}
                />
              </div>
              <div className="grid grid-cols-2 gap-[0.5rem] md:gap-3">
                <div className="flex flex-col md:gap-2 gap-1">
                  <p className="md:text-16-24 text-12-16 font-inter-500">
                    {t("IDS_DATE")}
                    <span className="ml-1 text-[#EC3A39]">*</span>
                  </p>
                  <MyDatePicker
                    fontSize="text-12-16"
                    onChange={(date) => {
                      setData({
                        ...data,
                        startAt: date?.toISOString(),
                        isSelectDay: true,
                      });
                    }}
                    position={"left"}
                    height={"h-[26px] md:h-[42px]"}
                    value={isMobile ? undefined : (event?.startAt && new Date(event?.startAt)) || date}
                  />
                </div>

                <TimePicker
                  label={
                    <p className="md:text-16-24 text-12-16 font-inter-500">
                      {t("IDS_TIME")}
                      <span className="ml-1 text-[#EC3A39]">*</span>
                    </p>
                  }
                  data={data}
                  setData={setData}
                  fontSizePlace="text-12-16"
                />
              </div>
              <TextAreaCommon
                type="vertical"
                label={t("IDS_NOTE")}
                placeholder={t("IDS_ENTER_NOTE")}
                attribute={"description"}
                dataAttribute={data["description"]}
                setData={setData}
                data={data}
                isRequired={false}
                validate={() => {
                }}
                setValidate={() => {
                }}
                hiddenMsgError={true}
                maxLength={255}
                fontSizePlace="text-12-16"
              />
            </div>
          </>
        )}
      </div>
    </DialogCommon>
  );
}
