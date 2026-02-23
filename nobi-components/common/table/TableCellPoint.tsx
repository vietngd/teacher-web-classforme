import React from "react";
import { TableCell } from "@mui/material";

interface Props {
  value: number;
  align?: "right" | "left";
  isAllTable?: boolean
}

const TableCellPoint = ({ value, align = "left", isAllTable = false }: Props) => {
  return (
    <>
      {isAllTable
        ? (value > 0)
          ? <TableCell className={`text-12-16 md:text-14-20 text-sec-2 font-inter-400 border border-blue-300 align-top`} align={align}>+{value}</TableCell>
          : <TableCell className={`text-12-16 md:text-14-20 text-sec-5 font-inter-400 border border-blue-300 align-top`} align={align}>{value}</TableCell>
        : <TableCell className='text-12-16 md:text-14-20 font-inter-400 border border-blue-300 align-top' align={align}>{value}</TableCell>
      }
    </>
  );
};

export default TableCellPoint;

