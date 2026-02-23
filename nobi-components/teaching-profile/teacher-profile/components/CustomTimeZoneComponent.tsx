import { InputAdornment, TextField } from "@mui/material";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import CaretDownDisabled from "@mfc/assests/icons/CaretDownDisabled.svg";
import CaretDown from "@mfc/assests/icons/CaretDownInput.svg";
import IcSearchBox from "@mfc/assests/icons/ic_searchbox.svg";
import { RulesReg } from "@mfc/helpers/interfaces";
import { stringNoSign } from "@mfc/helpers/utils/common";
import { isTypeOfNumber } from "@mfc/helpers/utils/teachingProfile";
import { validateFields } from "@mfc/helpers/utils/validate";
import { useTranslations } from "next-intl";

interface Props {
  label?: string;
  listOption: Array<any>;
  attribute: string;
  dataAttribute: any;
  setData: Function;
  data: any;
  setValidate: Function;
  validate: any;
  isRequired?: boolean;
  submittedTime?: any;
  placeholder: string;
  //pattern regex
  rules?: Array<RulesReg>;
  disabled?: boolean;
  fontBold?: string;
  hiddenSearch?: boolean;
  onSelect?: Function;
}

const CustomTimeZoneComponent = (props: Props) => {
  const {
    label,
    listOption,
    attribute,
    dataAttribute,
    setData,
    data,
    setValidate,
    validate,
    isRequired,
    submittedTime,
    placeholder,
    rules,
    disabled,
    fontBold,
    hiddenSearch,
    onSelect,
  } = props;
  const [value, setValue] = useState<any>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const ref: any = useRef(null);
  const [listData, setListData] = useState<Array<any>>([]);
  const t = useTranslations();
  const onChange = (record: any) => {
    setValue(record.value);
    setData((prev: any) => {
      prev[attribute] = record.value;
      return { ...prev };
    });
    onBlur(false, record.value);
    setIsOpen(false);

    if (onSelect) {
      onSelect(record.value);
    }
  };

  useEffect(() => {
    if (submittedTime != null) {
      onBlur(true, value);
    }
  }, [submittedTime]);

  useEffect(() => {
    setValue(dataAttribute || "");
  }, [dataAttribute]);

  const onBlur = (isImplicitChange = false, val: string) => {
    validateFields({
      isImplicitChange: isImplicitChange,
      label: label || "",
      key: attribute,
      value: isTypeOfNumber(val) ? val.toString() : val.trim(),
      isRequired: isRequired,
      setError: setValidate,
      error: validate,
      rules,
    });
  };

  const onClickOutside = (event: { target: any }) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    // Bind the event listener
    document.addEventListener("click", onClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("click", onClickOutside);
    };
  }, [ref]);

  const onChangeSearchText = (e: any) => {
    if (e.target.value?.trim()) {
      let arr = [];
      arr = listOption.filter((it: any) =>
        stringNoSign(it.text.toLocaleLowerCase()).includes(
          stringNoSign(e.target.value.trim().toLocaleLowerCase())
        )
      );
      setListData([...arr]);
      return;
    }
    setListData([...listOption]);
  };

  useEffect(() => {
    setListData([...listOption]);
  }, [listOption, isOpen]);

  const renderUtc = () => {
    let val = (listOption || []).filter((it) => it.value == value)[0]
      ?.rawOffset;
    if (val) {
      return val > 0 ? `(UTC +${val})` : `(UTC ${val})`;
    }
    return "";
  };

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <div
          className={`text-14-20 lg:text-16-24 ${
            fontBold ? fontBold : "font-inter-500"
          }`}
        >
          {label} {isRequired && <span className="text-sec-7">*</span>}
        </div>
      )}
      <div
        ref={ref}
        className={`${
          disabled
            ? "border-gray-1D bg-disabled"
            : "border-blue-200 bg-blue-100"
        } w-full border rounded h-[36px] lg:h-[40px] relative cursor-pointer`}
      >
        <div
          className="absolute w-full h-full z-[30]"
          onClick={() => {
            if (!disabled) {
              setIsOpen(!isOpen);
            }
          }}
        ></div>

        <div className="flex  item-center h-full px-3 py-1 lg:px-4 lg:py-2 w-full">
          <div className="relative flex-1 overflow-x-auto hidden-scroll-bar">
            {isTypeOfNumber(value) ? (
              value.toString()
            ) : value?.trim() ? (
              <div
                className="one-line-text text-14-20 lg:text-16-24 flex gap-1 absolute z-[30] top-[50%]"
                style={{ transform: "translateY(-50%)" }}
              >
                {(listOption || []).filter((it) => it.value == value)[0]?.label}{" "}
                {renderUtc()}
              </div>
            ) : (
              <div
                className={`one-line-text text-gray-1 text-14-20 lg:text-16-24 font-inter-400 flex gap-1 absolute z-1 top-[50%]`}
                style={{ transform: "translateY(-50%)" }}
              >
                {placeholder}
              </div>
            )}
          </div>
          <Image
            width={16}
            height={16}
            src={disabled ? CaretDownDisabled.src : CaretDown.src}
            alt=""
            className={`${isOpen ? "rotate-180" : ""} ${
              disabled ? "text-gray-1" : ""
            } cursor-pointer`}
          />
        </div>
        {isOpen && (
          <div className="absolute min-h-[100px] lg:w-[506px] w-full bg-white top-[105%] shadow-lg rounded max-h-[420px] px-3 py-3 z-[45]">
            {!hiddenSearch && (
              <div className="sticky z-[40] top-0 pb-2 bg-white">
                <TextField
                  size="small"
                  onChange={onChangeSearchText}
                  // Autofocus on textfield
                  autoFocus
                  placeholder="Tìm kiếm"
                  fullWidth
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
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <img src={IcSearchBox.src} alt="" />
                      </InputAdornment>
                    ),
                    style: { paddingLeft: 16, paddingRight: 16 },
                  }}
                  inputProps={{
                    style: { fontSize: 14, padding: 8 },
                  }}
                  // onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== "Escape") {
                      // Prevents autoselecting item while typing (default Select behaviour)
                      e.stopPropagation();
                    }
                  }}
                />
              </div>
            )}

            <div className="flex flex-col flex-1 overflow-auto max-h-[352px] popup-scrollbar">
              <p className="text-14-20 lg:text-16-24 font-inter-700 mb-2">
                {label}
              </p>
              {(listData || []).map((it, idx) => {
                return (
                  <div className="hover:bg-blue-100" key={idx}>
                    <div
                      className="flex gap-1 p-1"
                      onClick={() => onChange(it)}
                    >
                      <div
                        className={`flex-3 text-14-20 font-inter-400 my-auto  ${
                          value == it.value ? "text-primary" : ""
                        }`}
                      >
                        {it.label}
                      </div>
                      {it.rawOffset ? (
                        <div
                          className={`flex-1 text-14-20 font-inter-400 my-auto  ${
                            value == it.value ? "text-primary" : ""
                          }`}
                        >
                          UTC {it.rawOffset > 0 ? "+" : ""}
                          {it.rawOffset}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
              {!listData?.length && (
                <p className="font-inter-400 text-14-20 text-center">
                  {t("IDS_NO_SEARCH_RESULTS")}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomTimeZoneComponent;
