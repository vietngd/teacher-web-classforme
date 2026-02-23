import BookmarkSimple from "@mfc/assests/icons/BookmarkSimple.svg";
import Checks from "@mfc/assests/icons/Checks.svg";
import Clock from "@mfc/assests/icons/Clock.svg";
import ClockOrange from "@mfc/assests/icons/ClockOrange.svg";
import ClockPink from "@mfc/assests/icons/ClockPink.svg";
import {
  DateTimeFormat,
  DayInCalendar,
  daysOfWeekMini,
  LESSON_CATEGORY,
  REASONS_NOT_CONFIRM,
  STATUS_CONFIRM_LESSON,
} from "@mfc/helpers/constants/constants";
import { format } from "date-fns";

import Note from "@mfc/assests/icons/Note.svg";
import NotePencil from "@mfc/assests/icons/NotePencil.svg";
import Trash from "@mfc/assests/icons/Trash.svg";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import { confirmationEvent } from "@mfc/helpers/api/community";
import { IEvent } from "@mfc/helpers/interfaces/event";
import { formatDateTime, formattedTime } from "@mfc/helpers/utils/calendar";
import { isEmpty, removeEmptyFields } from "@mfc/helpers/utils/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import {
  Autocomplete,
  Divider,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";
import { ButtonCommon } from "../button/Button";
import { MyPoppover } from "../popover/NobiPoppover";

export interface ICalendarGridProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  selectedDay?: Date;
  setSelectedDay?: Dispatch<SetStateAction<Date | undefined>>;
  type: "delete" | "create" | "edit";
  setType: Dispatch<SetStateAction<"delete" | "create" | "edit">>;
  newCalendars: DayInCalendar[];
  eventSelected?: IEvent;
  setEventSelected: Dispatch<SetStateAction<IEvent | undefined>>;
  setShowNote?: Dispatch<SetStateAction<boolean>>;
  setFetchData: Dispatch<SetStateAction<boolean>>;
}

export function CalendarGrid(props: ICalendarGridProps) {
  const {
    open,
    setOpen,
    selectedDay,
    setSelectedDay,
    type,
    setType,
    newCalendars,
    eventSelected,
    setEventSelected,
    setFetchData,
  } = props;
  const now = new Date();
  const dateStringNow = format(now, DateTimeFormat.YEAR_MONTH_DAY);
  const t = useTranslations();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [dataLesson, setDataLesson] = useState<IEvent | undefined>(undefined);
  const [selectedReason, setSelectedReason] = useState<string>("");
  const dispatch = useAppDispatch();
  const handleConfirmationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStatus = e.target.value;
    if (dataLesson) {
      setDataLesson({
        ...dataLesson,
        confirmation: {
          ...dataLesson.confirmation,
          confirmationStatus: newStatus,
          reason: newStatus === "NOT_CONFIRMED" ? selectedReason : null,
        },
      });
    }
  };

  const handleConfirmation = async () => {
    try {
      let params: any = {
        eventId: dataLesson?.id,
        confirmationStatus: dataLesson?.confirmation?.confirmationStatus,
        reason: dataLesson?.confirmation?.reason,
      };

      const res: any = await confirmationEvent(removeEmptyFields(params));
      if (res.data) {
        setShowConfirmation(false);
        dispatch(
          setToast({
            message: "Cập nhật thành công",
            type: "success",
            show: true,
          })
        );
        setFetchData((before) => !before);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || "Cập nhật thất bại",
          type: "error",
          show: true,
        })
      );
    }
  };

  const getStatusColor = (status: string) => {
    const color = STATUS_CONFIRM_LESSON[status]?.color || "#6D6D6D";
    return color;
  };

  return (
    <>
      <div className="hidden md:grid grid-cols-7 w-full gap-0">
        {newCalendars.map((day: DayInCalendar, index: number) => {
          const isWeekend = index % 7 === 5 || index % 7 === 6;
          const isToday = dateStringNow === day.dateString;
          const isLast7Days = index >= newCalendars.length - 7;
          const isFirstDayOfMonth = day.dayOfMonth === 1;
          const month = new Date(day.dateString).getMonth() + 1;
          return (
            <div
              style={{
                borderBottomWidth: isLast7Days ? "2px" : "",
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setOpen(true);
                setSelectedDay && setSelectedDay(new Date(day.dateString));
                setEventSelected(undefined);
                setType("create");
              }}
              key={index}
              className={`border p-3 min-h-[126px] flex flex-col gap-[10px] border-blue-ribbon-100 ${
                isWeekend ? "md:bg-[#F5F5F5]" : "bg-white"
              }`}
            >
              <div
                className={`flex justify-end items-center ${
                  !day.isCurrentMonth && "text-[#B0B0B0] md:text-14-20"
                }`}
              >
                <div
                  className={
                    isToday
                      ? "bg-[#EC3A39] flex justify-center items-center w-6 h-6 rounded-full text-white p-1"
                      : ""
                  }
                >
                  <p className="md:text-14-20">{day.dayOfMonth}</p>
                </div>
                {isFirstDayOfMonth && <span>&nbsp;{`tháng ${month}`}</span>}
              </div>
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="w-full"
              >
                {day.eventList?.length ? (
                  <div className="w-full">
                    <div className="flex flex-col gap-2">
                      {day.eventList.map((data: IEvent, index: number) => {
                        const isReminder =
                          data.category === LESSON_CATEGORY.REMINDER;
                        const isLesson =
                          data.category === LESSON_CATEGORY.LESSON;
                        const isDeadline =
                          data.category ===
                          LESSON_CATEGORY.SUBMISSION_EVALUATION;
                        return (
                          <MyPoppover
                            key={index}
                            content={
                              <>
                                <div
                                  className={`${
                                    isReminder
                                      ? "border-secondaryV3"
                                      : isLesson
                                      ? "border-[#0085FF]"
                                      : "border-[#05B555]"
                                  }  p-2 bg-white rounded-lg shadow border justify-center items-center`}
                                >
                                  <div className="flex-col min-w-[240px] justify-start items-start gap-2 inline-flex">
                                    <div className="justify-between w-full items-start flex gap-2">
                                      <div
                                        className={`${
                                          isReminder
                                            ? "text-secondaryV3"
                                            : isLesson
                                            ? "text-[#0085FF]"
                                            : "text-[#05B555]"
                                        }  text-14-20 flex-1 font-inter-500 leading-tight tracking-tight`}
                                      >
                                        {data.name}
                                      </div>
                                      {isReminder && (
                                        <div className="justify-center items-center flex gap-2">
                                          <Image
                                            className="cursor-pointer"
                                            onClick={(e) => {
                                              e.preventDefault();
                                              e.stopPropagation();
                                              setEventSelected(data);
                                              setOpen(true);
                                              setType("edit");
                                            }}
                                            width={16}
                                            height={16}
                                            src={NotePencil.src}
                                            alt=""
                                          />
                                          <Image
                                            width={16}
                                            height={16}
                                            className="cursor-pointer"
                                            onClick={(e) => {
                                              e.preventDefault();
                                              e.stopPropagation();
                                              setEventSelected(data);
                                              setOpen(true);
                                              setType("delete");
                                            }}
                                            src={Trash.src}
                                            alt=""
                                          />
                                        </div>
                                      )}
                                    </div>
                                    <div className="border border-neutral-100 min-w-[200px] w-full"></div>
                                    <div className="items-center gap-1 flex">
                                      <Image
                                        width={16}
                                        height={16}
                                        src={
                                          isReminder
                                            ? ClockPink.src
                                            : isLesson
                                            ? Clock.src
                                            : ClockOrange.src
                                        }
                                        alt=""
                                        className={"w-4 h-4"}
                                      />
                                      <div className="text-black font-inter-400 text-12-16 leading-none tracking-tight">
                                        {isDeadline
                                          ? t("IDS_DEADLINE_MARKING")
                                          : t("IDS_TIME")}
                                        :&nbsp;
                                        {data?.startAt &&
                                          formattedTime(
                                            new Date(data.startAt as string)
                                          )}
                                        {data?.endAt &&
                                          data?.startAt &&
                                          formattedTime(
                                            new Date(data?.endAt as string)
                                          ) !==
                                            formattedTime(
                                              new Date(data.startAt as string)
                                            ) &&
                                          ` - ${formattedTime(
                                            new Date(data?.endAt as string)
                                          )}`}
                                      </div>
                                    </div>
                                    {!isDeadline && (
                                      <>
                                        {/*Hiển thị ghi chú*/}
                                        {isReminder && data.description ? (
                                          <div className="justify-start gap-1 inline-flex">
                                            <Image
                                              width={16}
                                              height={16}
                                              src={Note.src}
                                              alt=""
                                              className={"w-4 h-4"}
                                            />
                                            <div className="overflow-hidden max-w-[240px]">
                                              <p className="whitespace-normal text-black font-inter-400 text-12-16 leading-none tracking-tight">
                                                {data.description}
                                              </p>
                                            </div>
                                          </div>
                                        ) : null}

                                        {/*Hiển thị số buổi học*/}
                                        {isLesson ? (
                                          <div className="justify-start items-center gap-1 inline-flex">
                                            <Image
                                              width={16}
                                              height={16}
                                              src={BookmarkSimple.src}
                                              alt=""
                                              className={"w-4 h-4"}
                                            />
                                            <div className="text-black font-inter-400 text-12-16 leading-none tracking-tight">
                                              <>
                                                {t("IDS_SESSIONS")}{" "}
                                                {data.refData?.lesson?.index}/
                                                {
                                                  data.refData?.clazz
                                                    ?.numLessons
                                                }{" "}
                                                {t("IDS_SESSIONS_SHORT")}
                                              </>
                                            </div>
                                          </div>
                                        ) : null}
                                      </>
                                    )}
                                    {!isEmpty(data?.confirmation) &&
                                      isLesson && (
                                        <div className="items-center gap-1 flex w-full">
                                          <Image
                                            width={16}
                                            height={16}
                                            src={Checks.src}
                                            alt=""
                                            className={"w-4 h-4"}
                                          />
                                          <div className="text-black font-inter-400 text-12-16 leading-none tracking-tight">
                                            {t("IDS_CONFIRM")} :{" "}
                                          </div>
                                          <div
                                            className="rounded text-12-14 px-2 py-1"
                                            style={{
                                              backgroundColor:
                                                STATUS_CONFIRM_LESSON[
                                                  data?.confirmation
                                                    ?.confirmationStatus
                                                ]?.bgColor,
                                              color:
                                                STATUS_CONFIRM_LESSON[
                                                  data?.confirmation
                                                    ?.confirmationStatus
                                                ]?.color,
                                            }}
                                          >
                                            {STATUS_CONFIRM_LESSON[
                                              data?.confirmation
                                                ?.confirmationStatus
                                            ]?.name || "-"}
                                          </div>
                                          <button
                                            disabled={
                                              data?.confirmation
                                                ?.confirmationStatus ===
                                              "EXPIRED"
                                            }
                                            onClick={() => {
                                              setShowConfirmation(true);
                                              setDataLesson(data);
                                            }}
                                            className={`flex-1 flex justify-end items-center ${
                                              data?.confirmation
                                                ?.confirmationStatus ===
                                              "EXPIRED"
                                                ? "opacity-50"
                                                : ""
                                            }`}
                                          >
                                            <Image
                                              width={16}
                                              height={16}
                                              src={NotePencil.src}
                                              alt=""
                                            />
                                          </button>
                                        </div>
                                      )}
                                    {data?.confirmation?.confirmationStatus ===
                                      "UNCONFIRMED" && (
                                      <div className="text-12-16 text-[#EC3A39] italic">
                                        {t("IDS_CONFIRM_LESSON_DESCRIPTION")}
                                      </div>
                                    )}
                                    {data?.confirmation?.reason && (
                                      <div className="text-12-16 text-[#454545] italic">
                                        {t("IDS_REASON")}:{" "}
                                        {data?.confirmation?.reason}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </>
                            }
                            label={
                              <div
                                className={`font-inter-500 text-left flex items-center rounded p-1 text-12-16 w-full ${
                                  isReminder
                                    ? "text-secondaryV3 bg-[#FFF2F5]"
                                    : isLesson
                                    ? "text-[#0085FF] bg-[#E5F3FF]"
                                    : "text-[#05B555] bg-[#DFF6E4]"
                                }`}
                              >
                                {isLesson && (
                                  <>
                                    <span
                                      style={{
                                        backgroundColor: getStatusColor(
                                          data?.confirmation?.confirmationStatus
                                        ),
                                      }}
                                      className={`w-[6px] h-[6px] rounded-full mr-1 `}
                                    ></span>
                                  </>
                                )}
                                <span className="line-clamp-1 flex-1">
                                  {data.name}
                                </span>
                              </div>
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <div className="block md:hidden w-full mb-3">
        <div className="w-full">
          <div className="w-full">
            <div className="grid grid-cols-7 w-full mb-1">
              {daysOfWeekMini.map((day, index) => (
                <div className="" key={index}>
                  <p className="text-12-18 font-inter-400 text-center">{day}</p>
                </div>
              ))}
            </div>
            <Divider />
            <div className="grid grid-cols-7 w-full">
              {newCalendars.map((day: DayInCalendar, index: number) => {
                const isToday = dateStringNow === day.dateString;
                const isSelectedDay =
                  selectedDay?.toDateString() ===
                  new Date(day.dateString).toDateString();
                const isCurrentMonth = day.isCurrentMonth;
                const hasEvent = day.eventList?.length;
                return (
                  <p
                    onClick={() => {
                      setSelectedDay &&
                        setSelectedDay(new Date(day.dateString));
                    }}
                    className={`text-center w-full h-[40px] text-12-18 flex justify-center items-center font-inter-600 relative `}
                    key={index}
                  >
                    <span
                      className={
                        isToday && !selectedDay
                          ? "bg-[#EC3A39] text-white w-6 h-6 text-center flex justify-center items-center rounded-full"
                          : isSelectedDay && !isToday
                          ? "bg-[#059341] text-white w-6 h-6 text-center flex justify-center items-center rounded-full"
                          : isToday && isSelectedDay
                          ? "bg-[#EC3A39] text-white w-6 h-6 text-center flex justify-center items-center rounded-full"
                          : !isCurrentMonth
                          ? "text-[#B0B0B0] w-6 h-6 text-center flex justify-center items-center rounded-full"
                          : isToday
                          ? "text-[#EC3A39]"
                          : ""
                      }
                    >
                      {day.dayOfMonth}
                    </span>
                    {hasEvent ? (
                      <span className="w-1 absolute bottom-0.5 h-1 bg-neutral-gray-2 rounded-full"></span>
                    ) : null}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <BasicDialog
        showCloseIcon
        noBg
        open={showConfirmation}
        handleClose={() => setShowConfirmation(false)}
        title={t("IDS_CONFIRM_LESSON_MODAL_TITLE")}
        subTitle={t("IDS_CONFIRM_LESSON_MODAL_DESCRIPTION")}
        children={
          <div>
            <div className="flex-col w-full justify-start items-start gap-4 inline-flex">
              <div className="justify-between w-full items-start flex gap-2">
                <div
                  className={`  text-20-28 flex-1 font-inter-500 text-[#2178FB] leading-tight tracking-tight`}
                >
                  {dataLesson?.name}
                </div>
              </div>
              <div className="border border-[#F5F5F5] w-full"></div>
              <div className="items-center gap-1 flex">
                <Image
                  width={24}
                  height={24}
                  src={Clock.src}
                  alt=""
                  className={"w-6 h-6"}
                />
                <div className="text-black font-inter-400 text-16-24 leading-none tracking-tight">
                  {t("IDS_TIME")}
                  :&nbsp;
                  {dataLesson?.startAt &&
                    formattedTime(new Date(dataLesson.startAt as string))}
                  {dataLesson?.endAt &&
                    dataLesson?.startAt &&
                    formattedTime(new Date(dataLesson.endAt as string)) !==
                      formattedTime(new Date(dataLesson.startAt as string)) &&
                    ` - ${formattedTime(new Date(dataLesson.endAt as string))}`}
                </div>
              </div>

              <div className="justify-start items-center gap-1 inline-flex">
                <Image
                  width={24}
                  height={24}
                  src={BookmarkSimple.src}
                  alt=""
                  className={"w-6 h-6"}
                />
                <div className="text-black font-inter-400 text-16-24 leading-none tracking-tight">
                  <>
                    {t("IDS_SESSIONS")} {dataLesson?.refData?.lesson?.index}/
                    {dataLesson?.refData?.clazz?.numLessons}{" "}
                    {t("IDS_SESSIONS_SHORT")}
                  </>
                </div>
              </div>

              <div className="items-center gap-1 flex w-full">
                <Image
                  width={24}
                  height={24}
                  src={Checks.src}
                  alt=""
                  className={"w-6 h-6"}
                />
                <div className="text-black font-inter-400 text-16-24 leading-none tracking-tight">
                  {t("IDS_CONFIRM")} :{" "}
                </div>
                <RadioGroup
                  row
                  value={dataLesson?.confirmation?.confirmationStatus}
                  onChange={handleConfirmationChange}
                >
                  <FormControlLabel
                    value="CONFIRMED"
                    control={<Radio />}
                    label={
                      <div className="flex flex-row text-14-20 font-inter-400">
                        {t("IDS_CONFIRM")}
                      </div>
                    }
                  />
                  <FormControlLabel
                    value="NOT_CONFIRMED"
                    control={<Radio />}
                    label={
                      <div className="flex flex-row text-14-20 font-inter-400">
                        {t("IDS_UNCONFIRMED")}
                      </div>
                    }
                  />
                </RadioGroup>
              </div>

              {dataLesson?.confirmation?.confirmationStatus ===
                "NOT_CONFIRMED" && (
                <div className=" gap-1 flex flex-col w-full">
                  <div className=" font-inter-400 text-14-20 leading-none tracking-tight">
                    {t("IDS_REASON")} :{" "}
                    <span className="text-[#EC3A39]">*</span>
                  </div>
                  <Autocomplete<string>
                    size="small"
                    fullWidth
                    value={selectedReason}
                    onChange={(event, value) => {
                      setSelectedReason(value || "");
                      if (dataLesson) {
                        setDataLesson({
                          ...dataLesson,
                          confirmation: {
                            ...dataLesson.confirmation,
                            confirmationStatus:
                              dataLesson.confirmation?.confirmationStatus ||
                              "NOT_CONFIRMED",
                            reason: value || "",
                          },
                        });
                      }
                    }}
                    options={REASONS_NOT_CONFIRM}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={t("IDS_SELECT_REASON")}
                      />
                    )}
                  />
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <ButtonCommon
                variant="outlined"
                color="white"
                onClick={() => setShowConfirmation(false)}
                title={t("IDS_CANCEL")}
                size="l"
                disabled={false}
                bgOnHover="#FD7D9E"
                buttonType="secondary"
              />
              <ButtonCommon
                variant="outlined"
                color="green"
                onClick={() => {
                  handleConfirmation();
                }}
                title={t("IDS_CONFIRM")}
                size="l"
                disabled={false}
                bgOnHover="#059341"
                buttonType="primary"
              />
            </div>
          </div>
        }
      />
    </>
  );
}
