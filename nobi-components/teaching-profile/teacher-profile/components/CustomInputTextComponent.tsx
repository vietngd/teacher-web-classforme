import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import TrashRed from "@mfc/assests/icons/TrashRed.svg";

import {
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  TextFieldProps,
  makeStyles,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

type Props = TextFieldProps & {
  label: string;
  subLabel?: string | React.ReactNode;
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
  canDelete?: boolean;
  onChangeCallback?: Function;
  indexItem?: number;
  indexInput?: number;
  onDeleteCallback?: Function;
  maxLength?: number;
  multiValidate?: boolean;
  pattern?: string;
};

const CustomInputTextComponent = ({
  attribute,
  setData,
  data,
  isRequired,
  setValidate,
  validate,
  label,
  subLabel,
  submittedTime,
  rules,
  hiddenMsgError,
  dataAttribute,
  disabled,
  canDelete = false,
  onChangeCallback,
  indexItem,
  indexInput,
  onDeleteCallback,
  maxLength = 255,
  multiValidate = false,
  pattern,
  ...props
}: Props) => {
  const [value, setValue] = React.useState<string>("");
  const theme = useTheme();
  const t = useTranslations();
  const isMobile = useMediaQuery(theme.breakpoints.down(1024));
  const getFontSize = () => {
    return isMobile ? "14px" : "16px";
  };
  const getLineHeight = () => {
    return isMobile ? "20px" : "24px";
  };

  const onChange = (e: any) => {
    setValue(e.target.value);
    if (setData) {
      setData((prev: any) => {
        prev[attribute] = e.target.value;
        return { ...prev };
      });
    }
    if (onChangeCallback) {
      onChangeCallback(indexItem, e.target.value);
    }
    onBlur(false, e.target.value);
  };

  const onBlur = (isImplicitChange = false, val: string) => {
    if (!multiValidate) {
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
    }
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
    <div className={`flex flex-col gap-2`}>
      <div className="flex flex-col gap-1">
        <div className={`text-14-20 lg:text-16-24 font-inter-500`}>
          {label}
          {isRequired && <span className="ml-1 text-sec-7">*</span>}
        </div>
        {subLabel && (
          <div
            className={`text-12-16 md:text-14-20 text-gray-5c5c5c font-inter-400 italic`}
          >
            {subLabel}
          </div>
        )}
      </div>
      <div className={"flex flex-col flex-1"}>
        <div className="flex flex-row items-center gap-2">
          <Stack className="flex-1">
            <TextField
              value={value}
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
                pattern: pattern,
                style: { padding: "8px 0 8px 0" },
              }}
              InputProps={{
                style: {
                  height: isMobile ? "36px" : "40px",
                  paddingLeft: isMobile ? "12px" : "16px",
                  paddingRight: isMobile ? "12px" : "16px",
                },
                sx: {
                  fontSize: getFontSize(),
                  lineHeight: getLineHeight(),
                },
              }}
              className={`${
                disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
              } border-blue-400 font-inter-500 flex-1`}
              {...props}
            />
          </Stack>
          {onDeleteCallback && canDelete ? (
            <button
              className="flex gap-1"
              onClick={() => onDeleteCallback(indexItem, indexInput)}
            >
              <Image src={TrashRed.src} width={20} height={20} alt="" />
              <p
                className="text-14-20 font-inter-500 text-red-error underline"
                style={{ textUnderlineOffset: "2px" }}
              >
                {t("IDS_DELETE")}
              </p>
            </button>
          ) : null}
        </div>
      </div>

      {!hiddenMsgError && validate ? (
        <MessageError
          isError={validate[`${attribute}`]?.isError || false}
          message={validate[`${attribute}`]?.message || ""}
        />
      ) : null}

      {multiValidate && validate[`${attribute}`] && indexInput != null ? (
        <MessageError
          isError={validate[`${attribute}`][indexInput]?.isError || false}
          message={validate[`${attribute}`][indexInput]?.message || ""}
        />
      ) : null}
    </div>
  );
};

export default CustomInputTextComponent;
