import React from "react";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCellHeader from "../../common/table/TableCellHeader";
import TableCellStyled from "../../common/table/TableCellStyled";
import IcSortAscending from "@mfc/assests/icons/ic_sort_ascending.svg";
import Image from "next/image";
import CustomPagination from "@mfc/nobi-components/common/table/CustomPagination";
import usePagination from "@mfc/nobi-hooks/my-courses/usePagination";
import { format } from "date-fns";
import clsx from "clsx";
import { TransactionItem, TransactionsData } from "@mfc/helpers/interfaces/income";
import { usePaginationData } from "@mfc/nobi-hooks/income/usePaginationData";
import { formatNumber } from "@mfc/helpers/utils/common";
import { TRANSACTIONS_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

interface Props {
  data: TransactionsData;
  onSort: Function;
  onGetTransactions: Function;
  isAscCreatedDate: boolean;
  hiddenStatus?: boolean
}

export const DataTable = ({ data, onSort, onGetTransactions, isAscCreatedDate, hiddenStatus }: Props) => {
  let { changePage, currentData, currentPage, totalPage, totalResult } = usePaginationData(data, 10);
  const t = useTranslations();
  const jumpPage = (page: number) => {
    changePage(page, (currentPage: number) => onGetTransactions(currentPage - 1)).then(r => {
    });
  };

  const renderStatus = (status: string) => {
    switch (status) {
      case TRANSACTIONS_STATUS.SUCCESS:
        return t("IDS_SUCCESS");
      case TRANSACTIONS_STATUS.IN_PROGRESS:
        return t("IDS_PROCESSING");
      case TRANSACTIONS_STATUS.FAILED:
        return t("IDS_FAILED");
    }
  }

  return (
    <div className="flex flex-col md:border-[0.5px] md:border-[#D1D1D1] md:rounded md:p-4 gap-4">
      <div className="overflow-y-auto">
        <Table size="small" aria-label="a dense table" className={"table-fixed"}>
          {/*----------------------Header Title------------------*/}
          <TableHead>
            <TableRow>
              <TableCellHeader value={t("IDS_CONTENT")} widthCustom={'w-[226px] md:w-auto'} width={"80%"} />
              <TableCellHeader value={t("IDS_DATE")} widthCustom={'w-[125px]'} width={"10%"}>
                <div className={"flex flex-row items-center"}>
                  <p>{t("IDS_DATE")} </p>
                  <Image
                    onClick={() => onSort()}
                    src={IcSortAscending.src}
                    alt={""}
                    width={16} height={16}
                    className={`w-[16px] h-[16px] cursor-pointer mx-1 ${isAscCreatedDate ? "" : "rotate-180"}`}
                  />
                </div>
              </TableCellHeader>
              <TableCellHeader value={t("IDS_BALANCE_CHANGES")} align={"right"} widthCustom={'w-[150px]'} width={"10%"} />
              {!hiddenStatus &&
                <TableCellHeader value={t("IDS_STATUS")} widthCustom={'w-[130px]'} width={"10%"} />
              }
            </TableRow>
          </TableHead>

          {/*----------------------Content Data------------------*/}
          <TableBody>
            {currentData() && currentData().length ? currentData().map((item: TransactionItem, index: number) => (
              <TableRow
                key={index}
              >
                <TableCellStyled>{item.message}</TableCellStyled>
                <TableCellStyled>
                  {
                    item.executedAt ?
                      format(new Date(item.executedAt), "dd/MM/yyyy")
                      :
                      <div className={"text-center"}>
                        <span>-</span>
                      </div>
                  }
                </TableCellStyled>
                <TableCellStyled align={"right"}>
                  <span
                    className={clsx(
                      item.amount > 0 ? "text-[#059341]" : "text-[#F43434]",
                      "text-14-20 md:text-14-20 font-inter-400 align-top"
                    )}
                  >
                    {item.amount > 0 ? `+${formatNumber(item.amount)}` : formatNumber(item.amount)}
                  </span>
                </TableCellStyled>
                {!hiddenStatus &&
                  <TableCellStyled>{renderStatus(item.status)}</TableCellStyled>
                }
              </TableRow>
            ))
              : null
            }
          </TableBody>
        </Table>
      </div>
      <CustomPagination currentPage={currentPage} totalPage={totalPage} handleChangePage={jumpPage} totalData={totalResult} padding={"7px 12px !important"} />
    </div>
  );
};
