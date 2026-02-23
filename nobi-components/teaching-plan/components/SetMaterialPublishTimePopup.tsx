import * as React from "react";
import DialogCommon from "../../common/dialog/DialogCommon";
import { ButtonCommon } from "../../common/button/Button";
import { MyDatePicker } from "../../common/input/MyDatePicker";
import { TimePicker } from "../../common/input/TimePicker";
import { isValidTimeFormat, timeHandle } from "@mfc/helpers/utils/calendar";
import { useDispatch } from "react-redux";
import { setToast } from "@mfc/redux/slices/common";
import { updateMaterialPublishTime } from "@mfc/helpers/api/lesson";
import { addDays, subDays } from "date-fns";
import { useTranslations } from "next-intl";

export interface ISetMaterialPublishTimePopupProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  assignment: any;
  refetch: () => void;
}

export function SetMaterialPublishTimePopup(
  props: ISetMaterialPublishTimePopupProps
) {
  const t = useTranslations()
  const dispatch = useDispatch();
  const { setOpen, open, refetch, assignment } = props;
  const handleSubmit = async () => {
    try {
      const isValid = isValidTimeFormat(data.valueTimeString);
      if (!isValid) {
        dispatch(
          setToast({
            message: t('IDS_INVALID_TIME_FORMAT'),
            type: "error",
            show: true,
          })
        );
        return;
      }
      const body = {
        ...data,
        startAt: timeHandle(data.date, data.hour | 0, data.minute | 0),
      };
      const res = await updateMaterialPublishTime({
        lessonId: assignment?.id as string,
        materialPublishTime: body.startAt,
      });
      dispatch(
        setToast({
          message: t('IDS_SET_TIME_SUCCESS'),
          type: "success",
          show: true,
        })
      );
      refetch();
      setOpen(false);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t('IDS_ERROR_OCCURRED'),
          type: "error",
          show: true,
        })
      );
    }
  };
  const [data, setData] = React.useState<any>({
    date: new Date(),
    hour: 0,
    minute: 0,
    isSelectDay: false,
    valueTimeString: "",
  });
  const disableButton = React.useMemo(() => {
    let isInValidState = !data?.isSelectDay || !data?.valueTimeString;
    return isInValidState;
  }, [data]);

  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setOpen(false);
      }}
      noBg
      open={open}
      footer={
        <div className="flex flex-row gap-3 justify-center items-center">
          <div className="">
            <ButtonCommon
              bgOnHover="#049342"
              onClick={() => setOpen(false)}
              size="l"
              buttonType="primary"
              title={t('IDS_CANCEL')}
              disabled={false}
            />
          </div>
          <div className="">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={handleSubmit}
              size="l"
              buttonType={disableButton ? "gray" : "secondary"}
              title={t('IDS_SAVE_INFO')}
              disabled={disableButton}
            />
          </div>
        </div>
      }
      titleCustom={
        <p className="text-primary font-inter-700 md:text-24-32 text-center">
          {t('IDS_SET_DISPLAY_DATETIME')}
        </p>
      }
    >
      <div className="flex flex-col md:gap-6 gap-4">
        <div className="grid grid-cols-2 gap-[0.5rem] md:gap-3 ">
          <div className="flex flex-col md:gap-2 gap-1">
            <p className="md:text-16-24 text-12-16 font-inter-500 text-black">
              {t('IDS_DISPLAY_DATE')}
              <span className="ml-1 text-[#EC3A39]">*</span>
            </p>
            <MyDatePicker
              position={"left"}
              fontSize="text-12-16"
              height={"h-[26px] md:h-[42px]"}
              afterDate={subDays(new Date(), 1)}
              onChange={(date) => {
                setData({
                  ...data,
                  date: date,
                  isSelectDay: true,
                });
              }}
            />
          </div>

          <TimePicker
            placeholder={t('IDS_SELECT_HOURS')}
            data={data}
            setData={setData}
            fontSizePlace="text-12-16"
            label={
              <p className="md:text-16-24 text-12-16 font-inter-500 text-black">
                {t('IDS_DISPLAY_TIME')}
                <span className="ml-1 text-[#EC3A39]">*</span>
              </p>
            }
          />
        </div>
      </div>
    </DialogCommon>
  );
}
