import { RulesReg } from "@mfc/helpers/interfaces";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MenuItem, TextFieldProps } from "@mui/material";
import React from "react";
import Select from "@mui/material/Select";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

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
  onClickIcon?: Function;
  fixedWidth?: boolean;
  optionValues?: {
    label: string;
    value: string;
  }[];
};

const SelectCommon = (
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
    fixedWidth = true,
    onClickIcon,
    optionValues,
    placeholder,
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
    <div className="flex flex-col md:flex-row gap-1 md:gap-5 flex-1">
      <div
        className={`${fixedWidth ? "w-[180px]" : ""
          } label flex items-center md:text-16-24 text-14-20 font-inter-500 whitespace-nowrap`}
      >
        {label}
        {isRequired && <span className="ml-1 text-red">*</span>}
      </div>

      <div className={"flex flex-col flex-1"}>
        <Select
          placeholder={placeholder}
          className="w-full h-10 md:text-16-24 text-14-20 border-blue-200 bg-blue-100 rounded"
          onChange={onChange}
          value={value}
          displayEmpty={true}
          renderValue={
            value !== "" ? undefined : () => <span className={"text-gray-1 text-14-20 md:text-16-24 font-inter-400"}>{placeholder}</span>
          }
          // renderValue={value => value?.length ? value : placeholder}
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
          IconComponent={(_props) => {
            return (
              <div className={"absolute right-2 pointer-events-none"}>
                <KeyboardArrowDownIcon {..._props} className={`${_props.className.includes('MuiSelect-iconOpen') ? "rotate-180" : ""} text-16-24 md:text-24-28 font-inter-400`} />
              </div>
            )
          }}
        >
          {optionValues?.map((option: any, index: number) => (
            <MenuItem key={index} value={option.value} className="text-14-18 text-black hover:text-primary hover:bg-blue-ribbon-100">{option.label}</MenuItem>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default SelectCommon;
