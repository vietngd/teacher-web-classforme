import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { TextFieldProps, Tooltip } from "@mui/material";
import Image from "next/image";
import React from "react";
import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";
import { useTranslations } from "next-intl";

type Props = TextFieldProps & {
  label: string;
  attribute?: string;
  setData: Function;
  data: any;
  setValidate: Function;
  validate: any;
  isRequired?: boolean;
  submittedTime?: any;
  isError?: boolean;
  tooltipTitle?: any;

  //pattern regex
  rules?: Array<RulesReg>;

  hiddenMsgError?: boolean;

  dataAttribute?: any;
  isShowIcon?: boolean;
  onClickIcon?: Function;
  fixedWidth?: boolean;
  type?: "horizontal" | "vertical";
  maxLength?: number;
  gap?: string;
  isInfo?: boolean;
  fontSizePlace?: string;
  rows?: number;
  manual?: boolean;
};

const TextAreaCommon = ({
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
  onClickIcon,
  type = "horizontal",
  placeholder = "",
  gap,
  maxLength,
  fontSizePlace = "text-8-10",
  rows,
  isInfo = false,
  isError = false,
  tooltipTitle,
  ...props
}: Props) => {
  const t = useTranslations("");
  const [value, setValue] = React.useState<string>("");
  const onChange = (e: any) => {
    setValue(e.target.value);
    if (attribute) {
      setData((prev: any) => {
        prev[attribute] = e.target.value;
        return { ...prev };
      });
    } else {
      setData(e.target.value);
    }
    onBlur(false, e.target.value);
  };

  const onBlur = (isImplicitChange = false, val: string) => {
    validateFields({
      isImplicitChange: isImplicitChange,
      label: label,
      key: attribute || "",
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
    <div className={`flex flex-col ${gap ? gap : "gap-2"}`}>
      <div
        className={`${
          fixedWidth ? "w-[172px]" : ""
        } label flex items-center md:text-16-24 ${fontSizePlace}  font-inter-500 whitespace-nowrap`}
      >
        {label}
        {isRequired && <span className="ml-1 text-red">*</span>}
        {isInfo && (
          <Tooltip
            componentsProps={{
              tooltip: {
                sx: {
                  boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.1)",
                  bgcolor: "white",
                  color: "black",
                  "& .MuiTooltip-arrow": {
                    color: "white",
                  },
                },
              },
            }}
            arrow
            title={tooltipTitle}
          >
            <Image
              src={IcInfo}
              className="ml-1"
              alt="required"
              width={16}
              height={16}
            />
          </Tooltip>
        )}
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
          maxLength={maxLength}
          rows={rows || 3}
          className={`${disabled ? "bg-disabled text-gray-1" : "bg-blue-100"} ${
            isError
              ? "border-[#EC3A39] !bg-[#FEF1F1] placeholder:text-[#EC3A39]"
              : "border-blue-200"
          } focus:outline-none md:text-12-14 ${fontSizePlace} font-inter-400 flex-1 md:px-4 md:py-2 px-2 py-1 rounded border placeholder:text-12-14 placeholder:md:text-12-14 placeholder:text-gray-1 placeholder:font-inter-400`}
        />
      </div>
    </div>
  );
};

export default TextAreaCommon;
