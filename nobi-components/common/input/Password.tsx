import {RulesReg} from "@mfc/helpers/interfaces";
import {validateFields} from "@mfc/helpers/utils/validate";
import {IconButton, InputAdornment, TextField, TextFieldProps, useMediaQuery, useTheme} from "@mui/material";
import React from "react";
import icShowPass from "@mfc/assests/icons/ic_show_pass.svg";
import icHidePass from "@mfc/assests/icons/ic_hidden_pass.svg";
import Image from "next/image";
import clsx from "clsx";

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

const InputPassword = (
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
  const [showPassword, setShowPassword] = React.useState(false);

  const onChange = (e: any) => {
    validateFields({
      isImplicitChange: false,
      label: label,
      key: attribute,
      value: e.target.value?.trim(),
      isRequired: isRequired,
      setError: setValidate,
      error: validate,
      rules,
    });
    setValue(e.target.value);
    setData((prev: any) => {
      prev[attribute] = e.target.value;
      return {...prev};
    });

  };

  const onBlur = (isImplicitChange = false) => {
    validateFields({
      isImplicitChange: isImplicitChange,
      label: label,
      key: attribute,
      value: value?.trim(),
      isRequired: isRequired,
      setError: setValidate,
      error: validate,
      rules,
    });
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(768));
  const getFontSize = () => {
    return isMobile ? "14px" : "16px";
  };

  React.useEffect(() => {
    if (submittedTime != null) {
      onBlur(true);
    }
  }, [submittedTime]);

  React.useEffect(() => {
    setValue(dataAttribute || "");
  }, [dataAttribute]);

  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5 ">
      <div
        className={clsx(
          `w-[180px]`,
          "label text-14-20 md:text-16-24 font-inter-500"
        )}
      >
        {label}
        {
          isRequired &&
            <span className="ml-1 text-red-error">*</span>
        }
      </div>
      <TextField
        value={value}
        margin="normal"
        size="small"
        required
        fullWidth
        onChange={onChange}
        onBlur={() => onBlur(false)}
        sx={{
          mt: 0,
          mb: 0,
          '.MuiOutlinedInput-root': {
            background: disabled ? "#F5F5F5" : "#ECF3FF"
          },
          '&:hover fieldset': {
            border: "1px solid #C2D7FF !important"
          },
          '.Mui-disabled:hover fieldset': {
            border: "1px solid !important"
          },
        }}
        type={showPassword ? "text" : "password"}
        className={`${disabled ? "text-gray-1" : ""
        } border-blue-200 text-14-20 md:text-16-24 font-inter-400 flex-1`}
        InputProps={{
          sx: {
            fontSize: getFontSize(),
          },
          endAdornment: <InputAdornment style={{cursor: "pointer"}} position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={handleClickShowPassword}
              onMouseDown={handleMouseDownPassword}
              edge="end"
            >
              {showPassword ? <Image src={icHidePass.src} alt="show pass" className='w-[24px] h-[24px]' width={24} height={24}/> : <Image src={icShowPass.src} alt="hidden pass" className='w-[24px] h-[24px]' width={24} height={24}/>}
            </IconButton>
          </InputAdornment>,
        }}
        {...props}
      />

    </div>
  );
};

export default InputPassword;
