import React, { useEffect, useState } from "react";
import { useGetBalance } from "@mfc/nobi-hooks/income/useGetBalance";
import { useGetTransactions } from "@mfc/nobi-hooks/income/useGetTransactions";
import { BalanceData, TransactionsData, TransactionsParams } from "@mfc/helpers/interfaces/income";
import { FilterTime, TimeRangeProps } from "@mfc/nobi-components/common/filter/FilterTime";
import { CURRENCY, SORT, TRANSACTIONS_STATUS, TRANSACTIONS_TYPE } from "@mfc/helpers/constants/constants";
import { format } from "date-fns";
import { formatPrice, isEmpty } from "@mfc/helpers/utils/common";
import { formatNumber } from "@mfc/redux/slices/common";
import InputSearchIncome from "@mfc/nobi-components/income/filter/InputSearch";
import { DataTable } from "@mfc/nobi-components/income/table/DataTable";
import EmptyPoint from "@mfc/nobi-components/income/empty/EmptyPoint";
import IcEmptyPoint from "@mfc/assests/icons/ic_empty_point.svg";
import { useTranslations } from "next-intl";

const TransactionHistory = () => {
  const [requestBalance] = useGetBalance();
  const [requestTransactions] = useGetTransactions();
  const [loading, setLoading] = useState<boolean>(false);
  const [myBalance, setMyBalance] = useState<any>(null);
  const [dataTransactions, setDataTransactions] = useState<TransactionsData | null>(null);
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [timeRange, setTimeRange] = useState<TimeRangeProps>({
    fromDate: undefined,
    toDate: undefined,
  });
  const t = useTranslations();
  const [term, setTerm] = useState<string>("");
  const onGetTransactions = async (currentPage: number = 0, term: string = "", fromDate: string, toDate: string, isSortAsc: boolean = true) => {
    let params: TransactionsParams = {
      currency: CURRENCY.VND,
      status: `${TRANSACTIONS_STATUS.SUCCESS},${TRANSACTIONS_STATUS.IN_PROGRESS},${TRANSACTIONS_STATUS.FAILED}`,
      type: TRANSACTIONS_TYPE.TU,
      sortBy: "createdDate",
      sort: isSortAsc ? SORT.DESC : SORT.ASC,
      page: currentPage,
      size: 10,
    }
    if (term) {
      params = { ...params, term: term }
    }
    if (fromDate) {
      params = { ...params, fromDate: fromDate }
    }
    if (toDate) {
      params = { ...params, toDate: toDate }
    }
    await requestTransactions(
      params,
      setLoading,
      (res: TransactionsData) => {
        setDataTransactions(res as TransactionsData);
      },
      () => {
      }
    ).then(r => {
    });
  }
  useEffect(() => {
    onGetTransactions(0,
      term,
      timeRange.fromDate ? format(timeRange.fromDate, "yyyy-MM-dd") : "",
      timeRange.toDate ? format(timeRange.toDate, "yyyy-MM-dd") : "",
      isAscCreatedDate,
    ).then(r => {
    });
  }, [timeRange, isAscCreatedDate, term]);
  useEffect(() => {
    requestBalance(
      { currency: CURRENCY.VND },
      (res: BalanceData) => {
        setMyBalance(res.items);
      },
      () => {
      }
    ).then(r => {
    })
  }, []);

  return (
    <div className="w-full h-full">
      {!loading && (
        <div className="w-full h-full gap-4 flex flex-col">

          {/*------------------Tổng điểm có thể sử dụng----------------------*/}
          <div className={"rounded bg-white flex flex-row justify-between items-center p-3 md:px-4 md:py-2 gap-3"}>
            <div className={"flex flex-col md:flex-row items-start md:items-center flex-1 md:gap-4"}>
              <p className="text-14-20 md:text-16-24 text-black font-inter-700">{t("IDS_AVAILABLE_BALANCE")} </p>
              <p className={"text-14-20 md:text-20-28 text-[#059341] font-inter-700"}>
                {`${!isEmpty(myBalance?.VND?.availableBalance) ? formatPrice(myBalance?.VND?.availableBalance, ' VND') : ''}`}
              </p>
            </div>
          </div>

          <div className={"flex flex-col rounded bg-white p-3 md:p-5 gap-4"}>
            {/*------------------Filter theo thời gian---------------------------*/}
            <div className={"flex flex-col md:flex-row justify-between items-center gap-3"}>
              <p className="w-full md:w-auto text-16-24 md:text-24-32 text-primary font-inter-700">{t("IDS_RECEIVED_MONEY_HISTORY")} </p>
              <div className={"w-full md:w-auto flex flex-col md:flex-row gap-2"}>
                <InputSearchIncome
                  value={term}
                  setTerm={setTerm}
                  placeholder={t("IDS_SEARCH")}
                />
                <FilterTime
                  timeRange={timeRange}
                  setTimeRange={setTimeRange}
                />
              </div>
            </div>

            {/*----------------------Result Data--------------------------------*/}
            {
              dataTransactions && !isEmpty(dataTransactions.items) ?
                <div className={"flex flex-col gap-3"}>
                  {/*----------------------Tổng điểm----------------------------------*/}
                  <div className={"rounded bg-[#F5F5F5] flex flex-row justify-between items-center h-[36px] md:h-[44px] px-3 py-2 md:px-4"}>
                    <p className="w-full text-14-20 md:text-16-24 text-black font-inter-700">{t("IDS_TOTAL")} </p>
                    <p className="text-14-20 md:text-16-24 text-black font-inter-700">
                      {dataTransactions?.totalTransactionAmount ? formatNumber(dataTransactions?.totalTransactionAmount) : ''}
                    </p>
                  </div>
                  {/*----------------------Table điểm---------------------------------*/}
                  <DataTable
                    data={dataTransactions}
                    onGetTransactions={onGetTransactions}
                    onSort={() => {
                      setIsAscCreatedDate(!isAscCreatedDate)
                    }}
                    isAscCreatedDate={isAscCreatedDate}
                    hiddenStatus
                  />
                </div>
                :
                timeRange.fromDate || timeRange.toDate ?
                  <EmptyPoint
                    title={t("IDS_NO_RECEIVED_MONEY_HISTORY")}
                    icon={IcEmptyPoint}
                  />
                  :
                  <EmptyPoint
                    title={t("IDS_NO_RECEIVED_MONEY_HISTORY")}
                    icon={IcEmptyPoint}
                  />
            }
          </div>
        </div>

      )}
    </div>
  );
};

export default TransactionHistory;
