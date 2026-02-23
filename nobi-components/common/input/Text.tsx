import IcPencil from "@mfc/assests/icons/ic_pencil_line.svg";
import { RulesReg } from "@mfc/helpers/interfaces";
import { isEmpty } from "@mfc/helpers/utils/common";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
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
  isShowIcon?: boolean;
  onClickIcon?: Function;
  fixedWidth?: boolean;
  type?: "horizontal" | "vertical";
  maxLength?: number;
  isPopup?: boolean;
  gap?: string;
  fontSizePlace?: string;
  hasBorder?: boolean;
  labelStyled?: string;
  itemsPlace?:string;
};

const InputText = ({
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
  isPopup = false,
  gap = "gap-1",
  onClickIcon,
  type,
  maxLength,
  fontSizePlace = "text-8-10",
  hasBorder = true,
  labelStyled,
  itemsPlace="items-center",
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(768));
  const getFontSize = () => {
    if (isPopup) {
      return isMobile ? "12px" : "16px";
    }
    return isMobile ? "14px" : "16px";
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
    <div
      className={`flex flex-col ${gap}  ${
        type === "vertical" ? "md:flex-col" : "md:flex-row md:gap-5"
      }`}
    >
      <div
        className={`${fixedWidth ? "w-[180px]" : ""} label flex ${itemsPlace} ${
          isPopup ? "text-12-16" : ""
        } md:text-16-24 text-14-20 font-inter-500 whitespace-nowrap ${labelStyled}`}
      >
        {label}
        {isRequired && <span className="ml-1 text-[#EC3A39]">*</span>}
      </div>

      <div className={"flex flex-col flex-1"}>
        <Stack>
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
              "&": {
                borderRadius: "4px",
              },
              "&:hover fieldset": {
                border: "1px solid #C2D7FF !important",
              },
              ".Mui-disabled:hover fieldset": {
                border: "1px solid !important",
              },
              ".MuiOutlinedInput-notchedOutline": {
                border:
                  !hasBorder && disabled
                    ? "none !important"
                    : "1px solid #C2D7FF !important",
              },
              "input::placeholder": {
                color: "#B0B0B0",
                opacity: 1,
              },
            }}
            inputProps={{
              maxLength: maxLength,
            }}
            className={`${
              disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
            } border-blue-200 text-8-10 md:text-16-24 font-inter-400 flex-1`}
            InputProps={{
              sx: {
                fontSize: getFontSize(),
              },
              endAdornment: isShowIcon && (
                <InputAdornment style={{ cursor: "pointer" }} position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => {
                      if (onClickIcon != null) {
                        onClickIcon();
                      }
                    }}
                    edge="end"
                  >
                    <img src={IcPencil.src} alt="" className={"text-black"} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            {...props}
          />
        </Stack>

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

export default InputText;
