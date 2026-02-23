import Dialog, { DialogProps } from "@mui/material/Dialog";
import Image from "next/image";
import CloseIcon from "@mfc/assests/icons/ic_x_circle.svg";
import React from "react";
import { DialogContent } from "@mui/material";
import clsx from "clsx";

interface DialogCommonProps extends DialogProps {
  open: boolean;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  handleClose?: () => void;
  bgImg?: any;
  showCloseIcon?: boolean;
  noBg?: boolean;
  minHeight?: string;
  gap?: string;
  titleCustom?: React.ReactNode;
}

const DialogCommon = (props: DialogCommonProps) => {
  const {
    open,
    handleClose,
    children,
    maxWidth,
    bgImg,
    showCloseIcon,
    noBg,
    sx,
    minHeight = "",
    gap = "lg:gap-6",
    titleCustom,
    footer,
  } = props;
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      fullWidth
      maxWidth={maxWidth || "sm"}
      sx={{
        zIndex: 50,
        ".MuiPaper-root": {
          borderRadius: "20px",
          "& ::-webkit-scrollbar": {
            // width: "0px",
          },
        },
        ".MuiDialogContent-root": {
          padding: 0,
          display: "flex",
        },
        ...sx,
      }}
    >
      <DialogContent>
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={clsx(
            bgImg && !noBg ? "bg-img-success" : "",
            minHeight ? minHeight : "",
            "max-h-[720px] md:max-h-[900px]",
            "overflow-hidden",
            "flex flex-col flex-1"
          )}
          style={{
            background:
              !bgImg && !noBg
                ? `linear-gradient(180deg, #EAF9FF 14.6%, #D3F2FF 52.05%, #A9E7FF 99.77%)`
                : "",
          }}
        >
          <div className={"flex flex-col pt-4 px-4 md:pt-6 md:px-6"}>
            {showCloseIcon && (
              <div
                className="w-full flex justify-end cursor-pointer opacity-50"
                onClick={handleClose}
              >
                <Image
                  src={CloseIcon?.src}
                  alt=""
                  width={24}
                  height={24}
                  className="cursor-pointer w-[24px] h-[24px]"
                />
              </div>
            )}
            {titleCustom}
          </div>

          {/*---------------------Content-------------------------*/}
          <div
            className={clsx(
              gap,
              footer ? "pb-0" : "pb-4 md:pb-6",
              "w-full",
              "flex flex-col flex-1 overflow-auto items-center justify-between popup-scrollbar px-4 md:px-6 gap-4"
            )}
          >
            {children}
          </div>
          {/*---------------------Footer-------------------------*/}
          {footer ? (
            <div className={"pb-4 mt-3 sm:mt-4 px-4 md:pb-6 md:px-6"}>
              {footer}
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogCommon;
