import React from "react";
import { TableCell, TableCellProps } from "@mui/material";

type Props = TableCellProps & {
  align?: "right" | "left" | "center";
  noPadding?: boolean;
  classes?: string;
};

const TableCellStyled = ({
  align = "left",
  noPadding = false,
  classes,
  ...props
}: Props) => {
  return (
    <TableCell
      className={`!text-12-16 md:!text-14-20 font-inter-400 border !border-blue-300 align-center bg-white !text-black ${
        noPadding && "p-0"
      } ${classes}`}
      align={align}
      {...props}
    >
      {props.children || (
        <div className={"text-center"}>
          <span>-</span>
        </div>
      )}
    </TableCell>
  );
};

export default TableCellStyled;
