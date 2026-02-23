import ic_check_valid from "@mfc/assests/icons/ic_check_valid.svg";
import ic_copy from "@mfc/assests/icons/ic_copy.svg";
import MicIcon from "@mfc/assests/icons/ic_edit.svg";
import {
  default as ic_hide,
  default as ic_show,
} from "@mfc/assests/icons/ic_eye_slash.svg";
import PhoneIcon from "@mfc/assests/icons/ic_phone_input.svg";
import { FormError } from "@mfc/helpers/interfaces";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import Tooltip from "@mui/material/Tooltip";
import clsx from "clsx";
import {
  HTMLInputTypeAttribute,
  InputHTMLAttributes,
  forwardRef,
  useEffect,
  useState,
} from "react";

import Image from "next/image";
import Error from "./Error";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  isRequired?: boolean;
  tooltip?: string;
  classes?: string;
  showIconPassword?: boolean;
  showIconEdit?: boolean;
  showPasswordFirstTime?: boolean;
  error?: FormError;
  endAdornment?: any;
  placeholderClasses?: string;
  showIconCopy?: boolean;
  showIconPhone?: boolean;
  showCheckValid?: boolean;
  onCopy?: () => void;
  clickEditButton?: () => void;
}

const BasicInput = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      isRequired,
      tooltip,
      classes,
      showIconCopy,
      onCopy,
      showIconPassword,
      showPasswordFirstTime,
      type,
      error,
      endAdornment,
      placeholderClasses,
      showIconEdit,
      showCheckValid,
      showIconPhone,
      clickEditButton,
      ...props
    },
    ref
  ) => {
    const [isShowPassword, setIsShowPassword] = useState<boolean>(false);
    const [htmlType, setHtmlType] = useState<
      HTMLInputTypeAttribute | undefined
    >("text");

    useEffect(() => {
      if (showPasswordFirstTime) {
        setHtmlType("text");
      } else {
        setHtmlType(type);
      }
      setIsShowPassword(!!showPasswordFirstTime);
    }, [type, showPasswordFirstTime]);

    const toggletPasswod = (isShow: boolean) => {
      setIsShowPassword(isShow);
      setHtmlType(isShow ? "text" : "password");
    };

    return (
      <>
        <label className="block relative">
          {label && (
            <p className={"text-12-16 sm:text-14-20 mb-2 font-inter-500"}>
              {label}
              &nbsp;
              {isRequired && <span className={"text-red"}>*</span>}
              &nbsp;
              {tooltip && (
                <Tooltip
                  placement="top"
                  title={tooltip}
                  sx={{ fontSize: 16 }}
                  arrow
                >
                  <HelpOutlineIcon />
                </Tooltip>
              )}
            </p>
          )}
          <div className="relative">
            {showIconPhone && (
              <div className={"absolute left-[12px] top-1/2 -translate-y-1/2"}>
                <img
                  src={PhoneIcon?.src}
                  alt={"ic_copy"}
                  style={{ width: "20px", height: "20px" }}
                />
              </div>
            )}
            <input
              autoFocus
              ref={ref}
              className={clsx(
                "w-full h-10 text-16-24 p-2 rounded border-blue-400 outline-none bg-[#ecf3ff] tracking-[0.2px] font-inter-400 border",
                "placeholder:text-Neutral-Gray-4 placeholder:font-inter-300 placeholder:text-14-20",
                classes,
                {
                  ["text-red-6 border border-red-6 hover:border-red-6 focus:border-red-6"]:
                    error?.show,
                }
              )}
              type={htmlType}
              {...props}
            />
            {type === "password" && showIconPassword && (
              <button
                className={`absolute ${
                  showIconCopy ? "right-[48px]" : "right-[12px]"
                } top-1/2 -translate-y-1/2 `}
                onClick={() => toggletPasswod(!isShowPassword)}
              >
                {isShowPassword ? (
                  <img
                    src={ic_show.src}
                    alt={"ic_copy"}
                    style={{ width: "20px", height: "20px" }}
                  />
                ) : (
                  <img
                    src={ic_hide.src}
                    alt={"ic_copy"}
                    style={{ width: "20px", height: "20px" }}
                  />
                )}
              </button>
            )}
            {showIconEdit && (
              <div
                className={`absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer`}
                onClick={clickEditButton}
              >
                <Image src={MicIcon.src} width={20} height={20} alt="icon" />
              </div>
            )}
            {error && <Error {...error} />}
            {showIconCopy && (
              <button
                className={"absolute right-[12px] top-1/2 -translate-y-1/2"}
                onClick={onCopy}
              >
                <img
                  src={ic_copy}
                  alt={"ic_copy"}
                  style={{ width: "20px", height: "20px" }}
                />
              </button>
            )}
            {showCheckValid && (
              <div
                className={`absolute ${
                  showIconCopy || type === "password"
                    ? "right-[48px]"
                    : "right-[12px]"
                } top-1/2 -translate-y-1/2`}
              >
                <Image
                  src={ic_check_valid.src}
                  width={28}
                  height={28}
                  alt="icon"
                />
              </div>
            )}
          </div>
          {endAdornment}
        </label>
      </>
    );
  }
);

export default BasicInput;
