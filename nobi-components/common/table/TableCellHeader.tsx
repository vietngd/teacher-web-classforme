import React from "react";
import { TableCell, TableCellProps, Tooltip } from "@mui/material";
import clsx from "clsx";
import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";
import Image from "next/image";

type Props = TableCellProps & {
  value?: string;
  align?: "right" | "left" | "center";
  dateFilter?: boolean;
  widthCustom?: string;
  isInfo?: boolean;
  tooltipTitle?: any;
};

const TableCellHeader = ({
  value,
  align = "left",
  dateFilter = false,
  widthCustom,
  isInfo = false,
  tooltipTitle,
  ...props
}: Props) => {
  return (
    <TableCell
      // style={{width: minWidth ? `${minWidth}px !important` : '0px'}}
      className={clsx(
        widthCustom ? widthCustom : "",
        `!text-12-16 md:!text-14-20 !text-primary !font-inter-700 border !border-blue-300 bg-blue-100 relative`
      )}
      align={align}
      {...props}
    >
      {props.children || value}
      {isInfo && (
        <Tooltip
          title={tooltipTitle}
          componentsProps={{
            tooltip: {
              sx: {
                boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.1)",
                bgcolor: "white",
                color: "black",
                "& .MuiTooltip-arrow": {
                  color: "white",
                },
              },
            },
          }}
        >
          <Image src={IcInfo} alt="required" className="ml-1" width={16} height={16} />
        </Tooltip>
      )}
    </TableCell>
  );
};

export default TableCellHeader;
