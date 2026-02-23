import {Autocomplete, InputAdornment, TextField, TextFieldProps} from "@mui/material";
import React, {useEffect} from "react";
import {RulesReg} from "@mfc/helpers/interfaces";
import {validateFields} from "@mfc/helpers/utils/validate";
import {MessageError} from "@mfc/nobi-components/common/message/MessageError";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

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
  listSource: Array<any>;
}
const InputSearch = (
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
    listSource,
    ...props
  }: Props) => {
  const [value, setValue] = React.useState<any>(null);
  const onChange = (_: any, selected: any) => {
    setValue(selected);
    setData((prev: any) => {
      prev[attribute] = selected;
      return {...prev};
    });
    onBlur(false, selected.title);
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
      onBlur(true, value?.title);
    }
  }, [submittedTime]);

  React.useEffect(() => {
    setValue(dataAttribute || "");
  }, [dataAttribute]);

  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5">
      <div className={"label w-[180px] text-14-20 md:text-16-24 font-inter-500"}>
        {label}
        {
          isRequired &&
          <span className="ml-1 text-red-error">*</span>
        }
      </div>
      <div className={"flex flex-col flex-1"}>
        <Autocomplete
          freeSolo
          onChange={onChange}
          options={listSource}
          value={value}
          size="small"
          fullWidth
          disabled={disabled}
          disableClearable={true}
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
          className={`${
            disabled ? "bg-disabled text-gray-1" : "bg-blue-100"
          } border-blue-200 text-16-24 font-inter-400 flex-1`}
          disableListWrap={true}
          ListboxProps={{ style: { maxHeight: 200 } }}
          getOptionLabel={(option) => option.title || ""}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          renderInput={(params) => (
            <TextField
              {...params}
              {...props}
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <InputAdornment position="end">
                    <KeyboardArrowDownIcon />
                  </InputAdornment>
                ),
              }}

            />
          )}
        />
        {
          !hiddenMsgError && validate ?
            <MessageError isError={validate[`${attribute}`]?.isError || false}
                          message={validate[`${attribute}`]?.message || ""}/>
            :
            null
        }
      </div>
    </div>
  );
};
export default InputSearch;