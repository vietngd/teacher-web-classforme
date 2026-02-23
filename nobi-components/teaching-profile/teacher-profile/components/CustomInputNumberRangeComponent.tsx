import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { InputAdornment, TextField, TextFieldProps, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { PATTERN_REGEX } from "@mfc/helpers/constants/constants";
import { formatNumber } from "@mfc/helpers/utils/common";
import { min } from "date-fns";
import { useTranslations } from "next-intl";

type Props = TextFieldProps & {
  label?: string;
  attribute: string;
  secondAttribute: string;
  setData?: Function;
  data: any;
  setValidate: Function;
  validate: any;
  isRequired?: boolean;
  submittedTime?: any;
  //pattern regex
  rules?: Array<RulesReg>;
  hiddenMsgError?: boolean;
  dataAttribute?: any;
  secondDataAttribute?: any;
  suffix?: React.ReactNode;
  onChangeCallback?: Function;
  indexInput: number;
  maxLength?: number;
};

const CustomInputNumberRangeComponent = (
  {
    attribute,
    secondAttribute,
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
    secondDataAttribute,
    disabled,
    suffix,
    onChangeCallback,
    indexInput,
    maxLength = 255,
    ...props
  }: Props) => {
  const [value, setValue] = React.useState<string>("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(768));
  const getFontSize = () => {
    return isMobile ? "14px" : "16px";
  };
  const getLineHeight = () => {
    return isMobile ? "20px" : "24px";
  };
  const t = useTranslations()
  const onChange = (e: any) => {
    if (e.target.value === '' || PATTERN_REGEX.NumberRange.test(e.target.value)) {
      let text = e.target.value;
      let maxClass, minClass;
      if (text.includes("-")) {
        maxClass = text.split('-')[1] ? Number(text.split('-')[1]) : null;
        minClass = Number(text.split('-')[0]);
      } else {
        maxClass = text ? Number(text) : null;
        minClass = null;
      };
      setValue(text);
      if (onChangeCallback) {
        onChangeCallback(indexInput, maxClass, minClass, attribute, secondAttribute);
      };
      onBlur(false, text);
      if ((minClass && maxClass) && Number(minClass) >= Number(maxClass) || minClass == 0 || maxClass == 0) {
        validate["maxClassSize"][indexInput] = {
          isError: true,
          message: t("IDS_INVALID_STUDENT_COUNT"),
          checkRules: true,
        };
      }
      else if (text && !PATTERN_REGEX.NumberRangeRule.test(text)) {
        validate["maxClassSize"][indexInput] = {
          isError: true,
          message: t("IDS_INVALID_STUDENT_COUNT"),
          checkRules: true,
        };
      }
      else {
        validate["maxClassSize"][indexInput] = {
          isError: false,
          message: "",
          checkRules: true,
        };
      }
      setValidate({
        ...validate,
      });
    }
  };

  const onBlur = (isImplicitChange = false, val: string) => { };

  React.useEffect(() => {
    if (submittedTime != null) {
      onBlur(true, value);
    }
  }, [submittedTime]);

  React.useEffect(() => {
    if (secondDataAttribute != null && dataAttribute != null) {
      setValue(secondDataAttribute + "-" + dataAttribute || "");
      return;
    }
    if (secondDataAttribute != null) {
      setValue(secondDataAttribute + "-");
      return;
    }
    setValue(dataAttribute || "");
  }, [dataAttribute, secondDataAttribute]);

  return (
    <div
      className={`flex flex-col gap-2 `}
    >
      {
        label &&
        <div
          className={`one-line-text text-14-20 lg:text-16-24 font-inter-500`}
        >
          {label}
          {isRequired && <span className="ml-1 text-sec-7">*</span>}
        </div>
      }
      <div className="flex-1">
        <TextField
          value={value}
          margin="normal"
          required={isRequired}
          disabled={disabled}
          fullWidth
          onBlur={() => onBlur(false, value)}
          onChange={onChange}
          sx={{
            mt: 0,
            mb: 0,
            "&": {
              borderRadius: "4px",
            },
            "&:hover fieldset": {
              border: "1px solid #C2D7FF !important",
            },
            ".Mui-disabled:hover fieldset": {
              border: "1px solid #D1D1D1 !important",
            },
            ".Mui-disabled fieldset": {
              border: "1px solid #D1D1D1 !important",
            },
            ".MuiOutlinedInput-notchedOutline": {
              border: "1px solid #C2D7FF !important",
            },
            "input::placeholder": {
              color: "#B0B0B0",
              fontSize: getFontSize(),
              lineHeight: getLineHeight(),
              opacity: "1"
            },
          }}
          inputProps={{ maxLength: maxLength }}
          InputProps={{
            style: {
              height: isMobile ? "36px" : "40px",
            },
            sx: {
              fontSize: getFontSize(),
              lineHeight: getLineHeight(),
            },
            endAdornment: suffix && (
              <InputAdornment style={{ cursor: "pointer" }} position="end">
                {suffix}
              </InputAdornment>
            ),
          }}
          className={`${disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
            } border-blue-400 font-inter-500 flex-1`}
          {...props}
        />
      </div>

      {!hiddenMsgError && validate && validate[`${attribute}`] ? (
        <MessageError
          isError={validate[`${attribute}`][indexInput]?.isError || false}
          message={validate[`${attribute}`][indexInput]?.message || ""}
        />
      ) : null}
    </div>
  );
};

export default CustomInputNumberRangeComponent;
