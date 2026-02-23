import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import {
  InputAdornment,
  TextField,
  TextFieldProps,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { PATTERN_REGEX } from "@mfc/helpers/constants/constants";
import { formatNumber, isEmpty } from "@mfc/helpers/utils/common";
import { isTypeOfNumber } from "@mfc/helpers/utils/teachingProfile";

type Props = TextFieldProps & {
  label?: string;
  attribute: string;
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
  suffix?: React.ReactNode;
  onChangeValue?: Function;
  maxLength?: number;
  isNegativeNumber?: boolean;
  indexInput?: number;
  onChangeCallback?: Function;
  disable?: boolean;
  multiValidate?: boolean;
};

const CustomInputNumberComponent = ({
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
  disabled = false,
  suffix,
  onChangeValue,
  maxLength = 255,
  isNegativeNumber,
  indexInput,
  onChangeCallback,
  multiValidate = false,
  ...props
}: Props) => {
  const [value, setValue] = React.useState<string>("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(1024));
  const getFontSize = () => {
    return isMobile ? "14px" : "16px";
  };
  const getLineHeight = () => {
    return isMobile ? "20px" : "24px";
  };

  const onChange = (e: any) => {
    if (
      e.target.value == "" ||
      PATTERN_REGEX.Number.test(e.target.value.replaceAll(",", ""))
    ) {
      let text = e.target.value.replaceAll(",", "");

      if (setData) {
        setData((prev: any) => {
          prev[attribute] = isEmpty(text) ? null : Number(text);
          return { ...prev };
        });
      }

      if (onChangeValue) {
        onChangeValue(text);
      }
      if (onChangeCallback) {
        onChangeCallback(indexInput, isEmpty(text) ? null : Number(text), attribute);
      }
      onBlur(false, text);
      return;
    }
  };

  const onBlur = (isImplicitChange = false, val: any) => {
    if (!multiValidate) {
      validateFields({
        isImplicitChange: isImplicitChange,
        label: label || "",
        key: attribute,
        value: val != null ? val.toString()?.trim() : null,
        isRequired: isRequired,
        setError: setValidate,
        error: validate,
        rules,
      });
    }
  };

  React.useEffect(() => {
    if (submittedTime != null) {
      onBlur(true, value);
    }
  }, [submittedTime]);

  React.useEffect(() => {
    setValue(dataAttribute);
  }, [dataAttribute]);

  return (
    <div className={`flex flex-col gap-2`}>
      {label && (
        <div
          className={`one-line-text text-14-20 lg:text-16-24 font-inter-500`}
        >
          {label}
          {isRequired && <span className="ml-1 text-sec-7">*</span>}
        </div>
      )}

      <div className="flex-1">
        <TextField
          value={
            isNegativeNumber
              ? `${formatNumber(value) ? `-${formatNumber(value)}` : ""}`
              : formatNumber(value)
          }
          margin="normal"
          // size="small"
          // error={validate[attribute]?.isError || false}
          // helperText={!hiddenMsgError ? validate[attribute]?.message || "" : ""}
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
              opacity: "1",
            },
          }}
          inputProps={{
            maxLength: maxLength,
            style: { padding: '8px 0 8px 0' },
          }}
          InputProps={{
            sx: {
              fontSize: getFontSize(),
              lineHeight: getLineHeight(),
            },
            style: {
              height: isMobile ? "36px" : "40px",
              paddingLeft: isMobile ? "12px" : "16px",
              paddingRight: isMobile ? "12px" : "16px"
            },
            endAdornment: suffix && (
              <InputAdornment position="end">
                {suffix}
              </InputAdornment>
            ),
          }}
          className={`${disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
            } border-blue-400 text-14-20 lg:text-16-24 font-inter-500 flex-1`}
          {...props}
        />
      </div>

      {!hiddenMsgError && validate ? (
        validate[`${attribute}`] && indexInput != null ? (
          <MessageError
            isError={validate[`${attribute}`][indexInput]?.isError || false}
            message={validate[`${attribute}`][indexInput]?.message || ""}
          />
        ) : (
          <MessageError
            isError={validate[`${attribute}`]?.isError || false}
            message={validate[`${attribute}`]?.message || ""}
          />
        )
      ) : null}
    </div>
  );
};

export default CustomInputNumberComponent;
