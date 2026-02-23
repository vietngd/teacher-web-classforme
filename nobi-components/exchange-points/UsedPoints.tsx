import React, {useEffect, useState} from "react";
import PointsTable from "./table/PointsTable";
import {ButtonCommon} from "../common/button/Button";
import {CURRENCY, SORT, TRANSACTIONS_STATUS, TRANSACTIONS_TYPE} from "@mfc/helpers/constants/constants";
import {useGetTransactions} from "@mfc/nobi-hooks/exchange-points/useGetTransactions";
import {BalanceData, TransactionItem, TransactionsData, TransactionsParams} from "@mfc/helpers/interfaces/exchangePoint";
import {formatNumber, isEmpty} from "@mfc/helpers/utils/common";
import EmptyPoint from "@mfc/nobi-components/exchange-points/empty/EmptyPoint";
import IcEmptyPoint from "@mfc/assests/icons/ic_empty_point.svg";
import {FilterTime, TimeRangeProps} from "@mfc/nobi-components/exchange-points/filter/FilterTime";
import {format} from "date-fns";
import { useGetBalance } from "@mfc/nobi-hooks/exchange-points/useGetBalance";
import PaymentPointsPopUp from "./popup/ExchangePointsPopUp";
import StatusExchangePointsPopUp from "./popup/StatusExchangePointsPopup";
import { useTranslations } from "next-intl";

let thisYear = new Date().getFullYear();

const UsedPoints = () => {
  const [requestTransactions] = useGetTransactions();
  const [requestBalance] = useGetBalance();

  const [loading, setLoading] = useState<boolean>(true);
  const [dataTransactions, setDataTransactions] = useState<TransactionsData | null>(null);
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [myBalance, setMyBalance] = useState<any>(null);
  const [showPopUp, setShowPopUp] = useState(false);
  const [showPopUpStatus,setShowPopUpStatus] = useState(false);
  const [valueExchange,setValueExchange] = useState<string | null> (null);
  const [statusExchange,setStatusExchange] = useState<boolean |null>(null);
  const [timeRange, setTimeRange] = useState<TimeRangeProps>({
    fromDate: undefined,
    toDate: undefined,
  });
  const t = useTranslations();
  const onGetTransactions = async (currentPage: number = 0, fromDate: string, toDate: string, isSortAsc: boolean = true) => {
    let params: TransactionsParams = {
      currency: CURRENCY.CCXU,
      status: TRANSACTIONS_STATUS.SUCCESS,
      sortBy: "createdDate",
      sort: isSortAsc ? SORT.DESC : SORT.ASC,
      type: TRANSACTIONS_TYPE.WD,
      page: currentPage,
      size: 10,
    }
    if (fromDate) {
      params = {...params, fromDate: fromDate}
    }
    if (toDate) {
      params = {...params, toDate: toDate}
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
      timeRange.fromDate ? format(timeRange.fromDate, "yyyy-MM-dd") : "",
      timeRange.toDate ? format(timeRange.toDate, "yyyy-MM-dd") : "",
      isAscCreatedDate,
    ).then(r => {
    });
  }, [timeRange, isAscCreatedDate]);
  useEffect(() => {
    requestBalance(
      {currency: CURRENCY.CCXU},
      (res: BalanceData) => {
        setMyBalance(res.items);
      },
      () => {
      }
    ).then(r => {})
  }, [showPopUp]);
  return (
    <div className="w-full h-full">
      {!loading && (
        <div className="w-full h-full gap-4 flex flex-col">

          {/*------------------Tổng điểm có thể sử dụng----------------------*/}
          <div className={"rounded bg-white flex flex-row justify-between items-center p-3 md:px-4 md:py-2 gap-3"}>
            <div className={"flex flex-col md:flex-row items-start md:items-center flex-1 md:gap-4"}>
              <p className="text-14-20 md:text-16-24 text-black font-inter-700">{t("IDS_TOTAL_POINTS_AVAILABLE")}</p>
              <p className={"text-14-20 md:text-20-28 text-[#059341] font-inter-700"}>
              {`${!isEmpty(myBalance?.CCXU?.availableBalance) ? formatNumber(myBalance?.CCXU?.availableBalance) : ''}`}
              </p>
            </div>
            <div className={"w-[96px] md:w-auto"}>
              <ButtonCommon
                title={t("IDS_REDEEM_POINTS")}
                size={"s"}
                disabled={false}
                bgOnHover={"#FD7D9E"}
                buttonType={"secondary"}
                onClick={() => {
                  setShowPopUp(true)
                }}/>
            </div>
          </div>

          <div className={"flex flex-col rounded bg-white p-3 md:p-5 gap-4"}>
            {/*------------------Filter theo thời gian---------------------------*/}
            <div className={"flex flex-col md:flex-row justify-between items-center gap-3"}>
              <p className="w-full text-16-24 md:text-24-32 text-primary font-inter-700">{t("IDS_POINTS_USED")} </p>
              <FilterTime
                timeRange={timeRange}
                setTimeRange={setTimeRange}
              />
            </div>

            {/*----------------------Result Data--------------------------------*/}
            {
              dataTransactions && !isEmpty(dataTransactions.items) ?
                <div className={"flex flex-col gap-3"}>
                  {/*----------------------Tổng điểm----------------------------------*/}
                  <div className={"rounded bg-[#F5F5F5] flex flex-row justify-between items-center h-[36px] md:h-[44px] px-3 py-2 md:px-4"}>
                    <p className="w-full text-14-20 md:text-16-24 text-black font-inter-700">{t("IDS_TOTAL")} </p>
                    <p className="text-14-20 md:text-16-24 text-black font-inter-700">
                      {dataTransactions?.totalTransactionAmount ? formatNumber(dataTransactions?.totalTransactionAmount): ''}
                    </p>
                  </div>
                  {/*----------------------Table điểm---------------------------------*/}
                  <PointsTable
                    data={dataTransactions}
                    onGetTransactions={onGetTransactions}
                    onSort={() => {
                      setIsAscCreatedDate(!isAscCreatedDate)
                    }}
                    isAscCreatedDate={isAscCreatedDate}
                  />
                </div>
                :
                timeRange.fromDate || timeRange.toDate ?
                  <EmptyPoint
                    title={t("IDS_NO_REDEEM_POINTS_ACTIVITY_THIS_TIME")}
                    icon={IcEmptyPoint}
                  />
                  :
                  <EmptyPoint
                    title={t("IDS_NO_REDEEM_POINTS_ACTIVITY")}
                    icon={IcEmptyPoint}
                  />
            }
          </div>
        </div>
      )}
      <PaymentPointsPopUp
        showPopUp={showPopUp}
        setShowPopUp={setShowPopUp}
        totalPoint={myBalance?.CCXU?.currentBalance}
        setStatusExchange = {setStatusExchange}
        setShowPopUpStatus = {setShowPopUpStatus}
        setValueExchange = {setValueExchange}
        onCallBackSuccess={() => {
          onGetTransactions(0,
            timeRange.fromDate ? format(timeRange.fromDate, "yyyy-MM-dd") : "",
            timeRange.toDate ? format(timeRange.toDate, "yyyy-MM-dd") : "",
            isAscCreatedDate,
          ).then(r => {
          });
        }}
      />
      <StatusExchangePointsPopUp 
        showPopUpStatus = {showPopUpStatus}
        setShowPopUpStatus = {setShowPopUpStatus}
        statusExchange= {statusExchange}
        valueExchange={valueExchange}
      />
    </div>
  );
};

export default UsedPoints;
