import { Button } from "@mui/material";
import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface IButtonCommonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  icon?: any;
  size: "mini" | "s" | "l" | "xl";
  disabled: boolean;
  bgOnHover: string;
  buttonType:
    | "primary"
    | "secondary"
    | "gray"
    | "primary-border"
    | "secondary-border";
  onClick: any;
  variant?: "outlined" | "text";
  borderType?: "secondary-border" | "primary-border" | "red-border" | "none";
  fontSizeCustom?: string;
  height?: any;
  paddingCustom?: string;
  isMini?: boolean;
  className?: string;
  classCustom?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export function ButtonCommon({
  title,
  icon,
  size,
  buttonType,
  disabled,
  bgOnHover,
  onClick,
  variant = "text",
  borderType = "none",
  fontSizeCustom = "text-16-24",
  height = "",
  paddingCustom = "px-[12px] py-[8px]",
  isMini = false,
  className = "",
  classCustom,
  startIcon,
  endIcon,
  ...props
}: IButtonCommonProps) {
  // const sizeClassName = clsx(
  //   {
  //     mini: "h-[32px] p-[8px]",
  //     s: "h-[36px] px-[12px] py-[8px]",
  //     l: "h-[40px] px-[16px] py-[8px]",
  //     xl: "h-[48px] py-[12px] px-[24px]",
  //   }[size || "l"]
  // );

  const sizeClassName = (_size: string) => {
    switch (_size) {
      case "mini":
        // height: 32px
        return "h-6 text-12-16 p-1";
      case "s":
        // height: 36px
        return "h-[36px] text-14-20 px-[12px] py-[8px]";
      case "l":
        // height: 40px
        return "h-[40px] md:text-16-24 md:px-[16px] md:py-[8px]";
      case "xl":
        // height: 48px
        return "h-[48px] md:text-16-24 md:py-[12px] md:px-[24px]";
      default:
        return "";
    }
  };
  const styleClassName = clsx(
    {
      secondary: "bg-secondaryV3 text-white border-2 border-secondaryV3",
      primary: "bg-button-primary text-white border-2 border-button-primary",
      gray: "bg-gray-1 text-white border-2 border-gray-1",
      "secondary-border":
        "bg-white text-secondaryV3 border border-2 border-secondaryV3",
      "primary-border":
        "bg-white border border-button-primary border-2 text-button-primary",
      red: "bg-red-error text-white",
    }[buttonType || "primary"]
  );

  const styleBorder = clsx(
    {
      "secondary-border":
        "hover:bg-white hover:border-2 hover:border-secondaryV3 hover:text-secondaryV3",
      "primary-border":
        "hover:bg-white hover:border-button-primary hover:border-2 hover:text-button-primary",
      "red-border":
        "hover:bg-white hover:border-[#EC3A39] hover:border-2 hover:text-[#EC3A39]",
      none: "",
    }[borderType || "none"]
  );

  // const sizeTextClassName = clsx(
  //   {
  //     mini: "text-14-20",
  //     s: "text-14-20",
  //     l: "text-16-24",
  //     xl: "text-16-24",
  //   }[size || "l"]
  // );
  return (
    <button
      className={clsx(
        `inline-flex items-center justify-center rounded-[4px] normal-case ${
          className ? className : "md:w-auto"
        }`,
        isMini ? sizeClassName("mini") : sizeClassName("s"),
        `md:${sizeClassName("l")}`,
        styleClassName,
        styleBorder,
        paddingCustom,
        height,
        classCustom,
        // sizeTextClassName,
        { ...props }
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {startIcon && <span className="mr-2">{startIcon}</span>}
      {icon}
      <span className={`font-inter-500 whitespace-nowrap`}>{title}</span>
      {endIcon && <span className="ml-2">{endIcon}</span>}
    </button>
  );
}
