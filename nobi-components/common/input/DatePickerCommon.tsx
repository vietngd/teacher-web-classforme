import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { TextFieldProps } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { format } from "date-fns";
import dayjs from "dayjs";
import React from "react";
import { DateTimeFormat } from "@mfc/helpers/constants/constants";

type Props = TextFieldProps & {
  label: string;
  attribute: string;
  setData: Function;
  data: any;
  setValidate: Function;
  validate: any;
  isRequired?: boolean;
  submittedTime?: any;
  placeholder: string;

  //pattern regex
  rules?: Array<RulesReg>;

  hiddenMsgError?: boolean;

  dataAttribute?: any;
  isShowIcon?: boolean;
  onClickIcon?: Function;
  fixedWidth?: boolean;
  textEdit?: string;
  onClickText?: () => void;
  optionValues?: {
    label: string;
    value: string;
  }[];
};

const DatePickerCommon = ({
  attribute,
  setData,
  data,
  isRequired,
  setValidate,
  validate,
  label,
  submittedTime,
  rules,
  hiddenMsgError,
  dataAttribute,
  disabled,
  fixedWidth = true,
  isShowIcon = false,
  textEdit,
  onClickText,
  onClickIcon,
  optionValues,
  placeholder,
  ...props
}: Props) => {
  const [value, setValue] = React.useState<string>("");
  const onChange = (newValue: dayjs.Dayjs | null) => {
    if (dayjs(newValue).isValid()) {
      const formatedDate = format(
        (newValue as dayjs.Dayjs).toDate(),
        DateTimeFormat.YEAR_MONTH_DAY
      );
      setData((prev: any) => {
        return { ...prev, [attribute]: formatedDate };
      });
      onBlur(false, formatedDate);
    }
  };

  const onBlur = (isImplicitChange = false, val: string) => {
    validateFields({
      isImplicitChange: isImplicitChange,
      label: label,
      key: attribute,
      value: val?.trim(),
      isRequired: isRequired,
      setError: setValidate,
      error: validate,
      rules,
    });
  };

  React.useEffect(() => {
    if (submittedTime != null) {
      onBlur(true, value);
    }
  }, [submittedTime]);

  React.useEffect(() => {
    setValue(dataAttribute || "");
  }, [dataAttribute]);

  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5 flex-1">
      <div
        className={`${
          fixedWidth ? "w-[180px]" : ""
        } label flex items-center text-16-24 font-inter-500 whitespace-nowrap`}
      >
        {label}
        {isRequired && <span className="ml-1 text-red">*</span>}
      </div>

      <div className={"flex flex-col flex-1"}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            disableFuture={true}
            format="DD/MM/YYYY"
            slotProps={{
              textField: { placeholder: placeholder, disabled: true },
            }}
            className="bg-blue-100"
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
            value={dayjs(value)}
            onChange={onChange}
          />
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default DatePickerCommon;
