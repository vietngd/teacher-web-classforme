import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { TextField, TextFieldProps, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { PATTERN_REGEX } from "@mfc/helpers/constants/constants";

type Props = TextFieldProps & {
  label: string;
  attribute: string;
  setData: Function;
  data: any;
  setValidate: Function;
  validate: any;
  isRequired?: boolean;
  submittedTime?: any;

  //pattern regex
  rules?: Array<RulesReg>;

  hiddenMsgError?: boolean;

  dataAttribute?: any;
};

const InputNumber = (
  {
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
    ...props
  }: Props) => {
  const [value, setValue] = React.useState<string>("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(768));
  const getFontSize = () => {
    return isMobile ? "14px" : "16px";
  };

  const onChange = (e: any) => {
    if (e.target.value === '' || PATTERN_REGEX.Number.test(e.target.value)) {
      setValue(e.target.value);
      setData((prev: any) => {
        prev[attribute] = e.target.value;
        return { ...prev };
      });
      onBlur(false, e.target.value);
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
    <div className="flex flex-col md:flex-row gap-1 md:gap-5">
      <div className={"label w-[180px] text-14-20 md:text-16-24 font-inter-500 whitespace-nowrap"}>
        {label}
        {
          isRequired &&
          <span className="ml-1 text-red-error">*</span>
        }
      </div>
      <div className={"flex flex-col flex-1"}>
        <TextField
          value={value}
          margin="normal"
          size="small"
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
            "&:hover fieldset": {
              border: "1px solid #C2D7FF !important",
            },
            ".Mui-disabled:hover fieldset": {
              border: "1px solid !important",
            },
          }}
          className={`${disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
            } border-blue-200 text-16-24 font-inter-400 flex-1`}
          InputProps={{
            sx: {
              fontSize: getFontSize()
            },
          }}
          {...props}
        />
        {
          !hiddenMsgError && validate ?
            <MessageError isError={validate[`${attribute}`]?.isError || false}
              message={validate[`${attribute}`]?.message || ""} />
            :
            null
        }
      </div>

    </div>
  );
};

export default InputNumber;
