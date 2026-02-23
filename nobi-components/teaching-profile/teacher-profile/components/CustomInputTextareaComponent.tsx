import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { TextFieldProps } from "@mui/material";
import React from "react";

type Props = TextFieldProps & {
  label: string;
  placeholder?: string;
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
  fontBold?: string;
  maxLength?: number;
  rows?: number;
};

const CustomInputTextareaComponent = ({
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
  placeholder,
  fontBold,
  maxLength,
  rows = 4,
  ...props
}: Props) => {
  const [value, setValue] = React.useState<string>("");
  const onChange = (e: any) => {
    setValue(e.target.value);
    setData((prev: any) => {
      prev[attribute] = e.target.value;
      return { ...prev };
    });
    onBlur(false, e.target.value);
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
    <div className={`flex flex-col gap-2`} >
      <div className={`text-14-20 lg:text-16-24 ${fontBold ? fontBold : "font-inter-500"}`}>
        {label}
        {isRequired && <span className="ml-1 text-sec-7">*</span>}
      </div>

      <div className={"flex flex-col flex-1"}>
        <textarea
          aria-label="empty textarea"
          required={isRequired}
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          onBlur={() => onBlur(false, value)}
          onChange={(e) => onChange(e)}
          rows={rows}
          maxLength={maxLength}
          className={`${disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
            } border-blue-200 focus:outline-none text-14-20 lg:text-16-24 font-inter-400 flex-1 lg:px-4 lg:py-2 px-2 py-1 rounded border placeholder:text-14-20 placeholder:lg:text-16-24 placeholder:text-gray-1 placeholder:font-inter-400`}
        />

        {!hiddenMsgError && validate ? (
          <MessageError
            isError={validate[`${attribute}`]?.isError || false}
            message={validate[`${attribute}`]?.message || ""}
          />
        ) : null}
      </div>
    </div>
  );
};

export default CustomInputTextareaComponent;
