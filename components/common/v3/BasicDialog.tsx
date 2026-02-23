import Dialog, { DialogProps } from "@mui/material/Dialog";
import ic_close from "@mfc/assests/icons/ic_close_circle.svg";
import Image from "next/image";
import clsx from "clsx";

interface BasicDialogProps extends DialogProps {
  title?: string;
  subTitle?: string;
  open: boolean;
  children?: React.ReactNode;
  handleClose?: (event: {}, reason?: "backdropClick" | "escapeKeyDown") => void;
  bgImg?: any;
  showCloseIcon?: boolean;
  noBg?: boolean;
  titleClass?: string;
}

const BasicDialog = (props: BasicDialogProps) => {
  const {
    title,
    subTitle,
    open,
    handleClose,
    children,
    maxWidth,
    bgImg,
    showCloseIcon,
    noBg,
    sx,
    titleClass,
  } = props;
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      fullWidth
      maxWidth={maxWidth || "sm"}
      sx={{
        ".MuiPaper-root": {
          borderRadius: "16px",
          "& ::-webkit-scrollbar": {
            width: "4px",
          },
        },
        ...sx,
      }}
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className={`p-6 ${bgImg && !noBg ? "bg-img-success" : ""}`}
        style={{
          background:
            !bgImg && !noBg
              ? `linear-gradient(180deg, #EAF9FF 14.6%, #D3F2FF 52.05%, #A9E7FF 99.77%)`
              : "",
        }}
      >
        {showCloseIcon && (
          <div
            className="w-full flex justify-end cursor-pointer"
            onClick={handleClose}
          >
            <Image
              src={ic_close}
              alt=""
              width={36}
              height={36}
              className="w-[24px] h-[24px] "
            />
          </div>
        )}
        {title && (
          <div className="w-full flex flex-col items-center justify-between px-0">
            <p
              className={clsx(
                "w-full text-primary text-20-28 lg:text-24-32 text-center font-inter-700",
                subTitle ? "lg:mb-2 mb-2" : "lg:mb-2 mb-2",
                titleClass || ""
              )}
            >
              {title}
            </p>
            {subTitle && (
              <p className="text-[#6D6D6D] font-inter-400 text-14-20 mb-2 text-center">
                {subTitle}
              </p>
            )}
          </div>
        )}
        <div className="px-0">{children}</div>
      </div>
    </Dialog>
  );
};

export default BasicDialog;
