import CaretDownDisabled from "@mfc/assests/icons/CaretDownDisabled.svg";
import CaretDown from "@mfc/assests/icons/CaretDownInput.svg";
import IcClose from "@mfc/assests/icons/icCloseBlack.svg";
import IcSearchBox from "@mfc/assests/icons/ic_searchbox.svg";
import { RulesReg } from "@mfc/helpers/interfaces";
import { isEmpty, stringNoSign } from "@mfc/helpers/utils/common";
import { validateFields } from "@mfc/helpers/utils/validate";
import { MessageError } from "@mfc/nobi-components/common/message/MessageError";
import { Checkbox, InputAdornment, TextField } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

interface Props {
  label: string;
  labelErr?: string;
  listOption: Array<any>;
  attribute: string;
  dataAttribute: any;
  setData: Function;
  data: any;
  setValidate?: Function;
  validate?: any;
  isRequired?: boolean;
  submittedTime?: any;
  placeholder: string;
  //pattern regex
  rules?: Array<RulesReg>;
  disabled?: boolean;
  onSelect?: Function;
  defaultValue?: any;
}

const CustomMultiSelect = (props: Props) => {
  const {
    label,
    labelErr,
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
    onSelect,
    defaultValue,
  } = props;
  const [value, setValue] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const ref: any = useRef(null);
  const t = useTranslations();
  const [listData, setListData] = useState<Array<any>>([]);
  useEffect(() => {
    if (data[attribute] && !data[attribute].length) {
      setValue(defaultValue);
      setData((prev: any) => {
        return { ...prev, [attribute]: defaultValue };
      });
    }
  }, [defaultValue]);

  const onChange = (record: any) => {
    let arr = [...value];
    let findIdx = arr.findIndex((it: any) => it === record.value);
    if (findIdx >= 0) {
      arr.splice(findIdx, 1);
    } else {
      arr = [...arr, record.value];
    }
    setValue(arr);
    if (onSelect) {
      let listSub: any = [];
      if (arr && arr.length) {
        arr.map((it) => {
          listSub = [
            ...listSub,
            ...((listOption || []).filter((itF) => itF.value == it) || []),
          ];
        });
      }
      onSelect(listSub);
    }
    setData((prev: any) => {
      return { ...prev, [attribute]: arr };
    });

    onBlur(false, arr);
  };

  useEffect(() => {
    if (submittedTime != null) {
      onBlur(true, value);
    }
  }, [submittedTime]);

  useEffect(() => {
    setValue(dataAttribute || []);
  }, [dataAttribute]);

  const onBlur = (isImplicitChange = false, val: Array<any>) => {
    if (setValidate) {
      validateFields({
        isImplicitChange: isImplicitChange,
        label: label || labelErr || "",
        key: attribute,
        value: val && val.length ? val.toString() : null,
        isRequired: isRequired,
        setError: setValidate,
        error: validate,
        rules,
      });
    }
  };

  const removeItem = (val: string) => {
    if (value && value.length) {
      let arr = [...value];
      let findIdx = arr.findIndex((it) => it == val);
      findIdx > -1 && arr.splice(findIdx, 1);

      if (onSelect) {
        let listSub: any = [];
        if (arr && arr.length) {
          arr.map((it) => {
            listSub = [
              ...listSub,
              ...((listOption || []).filter((itF) => itF.value == it) || []),
            ];
          });
        }
        onSelect(listSub);
      }

      setValue([...arr]);
      setData((prev: any) => {
        return { ...prev, [attribute]: arr };
      });
      onBlur(false, arr);
    }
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
    setSearchValue(e.target.value);
    if (e.target.value?.trim()) {
      let arr = [];
      arr = listOption.filter((it: any) =>
        stringNoSign(it.label.toLocaleLowerCase()).includes(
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
  const isSelectAll = useMemo(() => {
    return listOption?.length === value?.length;
  }, [listOption, value]);
  const onClickSelectAll = () => {
    if (isSelectAll) {
      setValue([]);
      if (onSelect) {
        onSelect([]);
      }
      setData((prev: any) => {
        return { ...prev, [attribute]: [] };
      });
      onBlur(false, []);
      return;
    }
    const arr = listOption.map((it) => it.value);
    setValue(arr);
    let listSub: any[] = [];
    for (const it of listOption) {
      const _listSub = [...(it?.subCategories || [])];
      listSub = [...listSub, ..._listSub];
    }
    if (onSelect) {
      onSelect(listOption);
    }

    setData((prev: any) => {
      return { ...prev, [attribute]: arr };
    });
    onBlur(false, arr);
  };
  return (
    <div className="flex flex-col gap-2">
      {!isEmpty(label) && (
        <div className="text-14-20 lg:text-16-24 font-inter-500">
          {label} {isRequired && <span className="text-sec-7">*</span>}
        </div>
      )}
      <div
        ref={ref}
        onClick={() => {
          if (!disabled) {
            setIsOpen(true);
          }
        }}
        className={`${
          disabled
            ? "border-gray-1D bg-disabled"
            : "border-blue-200 bg-blue-100"
        } flex items-center w-full border rounded min-h-[36px] lg:min-h-[40px] relative cursor-pointer`}
      >
        {/* <div className="absolute w-full h-full z-[30]" onClick={() => {
					if (!disabled) {
						setIsOpen(!isOpen)
					}
				}}></div> */}

        <div className="flex item-center px-3 py-2 lg:px-3 lg:py-1 w-full">
          <div className="flex-1 flex">
            {value && value.length ? (
              <div className="flex gap-1 flex-wrap">
                {(value || []).map((val, idx) => {
                  return (
                    <div
                      key={idx}
                      className="bg-blue-ribbon-100 border rounded border-blue-300 flex gap-1 px-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(val);
                      }}
                    >
                      <div className="text-14-20 m-auto font-inter-400 whitespace-nowrap flex-1">
                        {
                          (listOption || []).filter((it) => it?.value == val)[0]
                            ?.label
                        }
                      </div>
                      <div className="w-[12px] m-auto">
                        <Image
                          src={IcClose.src}
                          alt=""
                          width={12}
                          height={12}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  );
                })}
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
          {/* <div className="my-auto">
            <KeyboardArrowDownIcon className={`${isOpen ? "rotate-180" : ""} ${disabled ? "text-gray-1" : ""} text-16-24 lg:text-24-28 font-inter-400`} />
          </div> */}
        </div>

        {isOpen && (
          <div className="absolute min-h-[100px] w-full bg-white top-[105%] shadow-lg rounded max-h-[420px] px-3 py-3 z-[45]">
            <div className="sticky z-[40] top-0 pb-2 bg-white">
              <TextField
                size="small"
                value={searchValue}
                onChange={onChangeSearchText}
                // Autofocus on textfield
                autoFocus
                placeholder={t("IDS_SEARCH")}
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
                      <Image
                        src={IcSearchBox.src}
                        alt=""
                        width={24}
                        height={24}
                        className="w-[24px] h-[24px] object-fill"
                      />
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

            <div className="flex flex-col flex-1 overflow-auto max-h-[352px] popup-scrollbar">
              <p className="text-14-20 lg:text-16-24 font-inter-700 mb-2">
                {label}
              </p>
              {listData?.length && !searchValue ? (
                <div className="hover:bg-blue-100">
                  <div
                    className="flex gap-1 p-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClickSelectAll();
                    }}
                  >
                    <Checkbox
                      checked={isSelectAll}
                      sx={{
                        p: 0,
                        color: "#252EAE",
                        "&.Mui-disabled": { color: "#888888" },
                      }}
                    />
                    <div
                      className={`text-14-20 font-inter-400 my-auto ${
                        isSelectAll ? "text-primary" : ""
                      }`}
                    >
                      {t("IDS_SELECT_ALL")}
                    </div>
                  </div>
                </div>
              ) : null}

              {(listData || []).map((it, idx) => {
                let check = (value || []).some((fi) => fi === it.value);
                return (
                  <div className="hover:bg-blue-100" key={idx}>
                    <div
                      className="flex gap-1 p-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        onChange(it);
                      }}
                    >
                      <Checkbox
                        checked={check}
                        sx={{
                          p: 0,
                          color: "#252EAE",
                          "&.Mui-disabled": { color: "#888888" },
                        }}
                      />
                      <div
                        className={`text-14-20 font-inter-400 my-auto ${
                          check ? "text-primary" : ""
                        }`}
                      >
                        {it.label}
                      </div>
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
      {validate ? (
        <MessageError
          isError={validate[`${attribute}`]?.isError || false}
          message={validate[`${attribute}`]?.message || ""}
        />
      ) : null}
    </div>
  );
};

export default CustomMultiSelect;
