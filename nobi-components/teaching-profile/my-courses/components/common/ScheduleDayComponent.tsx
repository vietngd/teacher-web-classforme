import CustomInputTextComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputTextComponent";
import CustomSelectComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomSelectComponent";
import TrashRed from "@mfc/assests/icons/TrashRed.svg";
import Image from "next/image";
import { WEEKDAYS_CONSTANT } from "@mfc/helpers/constants/constants";
import { CustomTimePickerComponent } from "./CustomTimePickerComponent";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { useTranslations } from "next-intl";

interface Props {
  dataUser: any;
  dataItem: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  index: number;
  indexScheduleDays: number;
  onDelete: Function;
  onChangeScheduleDayTimePicker: Function,
  validateTime: any;
  setValidateTime: Function;
  canDelete: boolean;
}

const ScheduleDayComponent = (props: Props) => {
  const { validateTime, setValidateTime, onChangeScheduleDayTimePicker, dataUser, dataItem, setDataUser, setValidate, validate, index, indexScheduleDays, onDelete, canDelete } = props;
  const t = useTranslations()
  const renderEndDate = (list: Array<any>, nextDay: boolean, val?: string) => {
    if (val && nextDay) {
      let findIdx = list.findIndex((it: any) => it.code === val);
      if (findIdx > -1) {
        findIdx = (findIdx == (list.length - 1)) ? 0 : (findIdx + 1);
      }
      return list[findIdx]?.code || "";
    }
    return val;
  };

  return (
    <div className="flex md:flex-row items-center flex-wrap border md:border-0 rounded p-3 md:p-0">
      <div className="w-full md:w-[105px] md:mr-4 flex justify-between ">
        <div className="text-14-20 lg:text-16-24 font-inter-500">
          {`${t("IDS_SESSIONS_SHORT_CAP")} ${indexScheduleDays + 1}`}
        </div>
        {
          canDelete
            ? <button className="md:hidden" onClick={() => onDelete(index, indexScheduleDays)}>
              <div className="flex">
                <Image src={TrashRed.src} width={20} height={20} alt="" />
                <p className="text-14-20 font-inter-500 text-red-error underline"
                  style={{ textUnderlineOffset: "2px" }}>
                  {t("IDS_DELETE")}
                </p>
              </div>
            </button>
            : null
        }
      </div>
      <div className="flex-1 md:flex flex-row md:gap-6 pt-3 md:pt-0">
        <div className="w-full flex flex-col md:flex-row md:space-x-6">
          <div className="w-full items-end flex flex-1 space-x-2">
            <div className="w-1/2">
              <CustomSelectComponent
                label={t("IDS_START_TIME")}
                listOption={WEEKDAYS_CONSTANT.map(v => ({ ...v, label: t(v.label) }))}
                attribute={"dayOfWeek"}
                dataAttribute={dataItem[indexScheduleDays]?.dayOfWeek || ""}
                onChangeCallback={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_DAY_OFF_WEEK")}
                hiddenSearch
                indexItem={index}
                isRequired
                indexScheduleDays={indexScheduleDays} />
            </div>
            <div className="w-1/2">
              <CustomTimePickerComponent
                label={""}
                dataAttribute={dataItem[indexScheduleDays]?.startTime}
                dataItem={dataItem[indexScheduleDays]?.startTime}
                onChangeScheduleDayTimePicker={onChangeScheduleDayTimePicker}
                fontSizePlace="text-12-16"
                attribute={"startTime"}
                indexItem={index}
                
                indexScheduleDays={indexScheduleDays}
              // subAttribute="startTime"
              // validate={validateDailyFreeTime}
              // setValidate={setValidateDailyFreeTime}
              />
            </div>
          </div>
          <div className="w-full items-end flex flex-1 space-x-2 pt-6 md:pt-0">
            <div className="w-1/2">
              <CustomSelectComponent
                label={t("IDS_END_TIME")}
                listOption={WEEKDAYS_CONSTANT.map(v => ({ ...v, label: t(v.label) }))}
                attribute={"dayOfWeek"}
                dataAttribute={renderEndDate(WEEKDAYS_CONSTANT.map(v => ({ ...v, label: t(v.label) })), dataItem[indexScheduleDays]?.endTime?.nextDay, dataItem[indexScheduleDays]?.dayOfWeek || "")}
                onChangeCallback={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t('IDS_DAY_OFF_WEEK')}
                hiddenSearch
                indexItem={index}
                indexScheduleDays={indexScheduleDays}
                disabled
                isRequired
              />
            </div>
            <div className="w-1/2">
              <CustomTimePickerComponent
                label={""}
                dataAttribute={dataItem[indexScheduleDays]?.endTime}
                dataItem={dataItem[indexScheduleDays]?.endTime}
                onChangeScheduleDayTimePicker={onChangeScheduleDayTimePicker}
                fontSizePlace="text-12-16"
                attribute={"endTime"}
                indexItem={index}
                indexScheduleDays={indexScheduleDays}
                disabled
              // subAttribute="startTime"
              // validate={validateDailyFreeTime}
              // setValidate={setValidateDailyFreeTime}
              />
            </div>
          </div>
        </div>
        {
          canDelete
            ? <button className="hidden md:block" onClick={() => onDelete(index, indexScheduleDays)}>
              <div className="flex">
                <Image src={TrashRed.src} width={20} height={20} alt="" />
                <p className="text-14-20 font-inter-500 text-red-error underline"
                  style={{ textUnderlineOffset: "2px" }}>
                  {t("IDS_DELETE")}
                </p>
              </div>
            </button>
            : null
        }
      </div>
      {
        (validateTime[index] && validateTime[index][`${indexScheduleDays}overlap`]?.isError ||
          validateTime[index] && validateTime[index][`${indexScheduleDays}`]?.isError) &&
        <div className="w-full pt-2 md:pt-4">
          <div className="md:pl-[121px]">
            {
              validateTime[index][`${indexScheduleDays}`]?.isError ?
                <MessageError
                  isError={validateTime[index][`${indexScheduleDays}`]?.isError || false}
                  message={validateTime[index][`${indexScheduleDays}`]?.message || ""}
                  textSize="text-12-16"
                />
                :
                <MessageError
                  isError={validateTime[index][`${indexScheduleDays}overlap`]?.isError || false}
                  message={validateTime[index][`${indexScheduleDays}overlap`]?.message || ""}
                  textSize="text-12-16"
                />
            }
          </div>
        </div>
      }
    </div>
  );
}
export default ScheduleDayComponent;

