import React, { useEffect, useState } from "react";
import { ButtonCommon } from "../common/button/Button";
import { CURRENCY, SORT, TRANSACTIONS_STATUS, TRANSACTIONS_TYPE } from "@mfc/helpers/constants/constants";
import { BalanceData, GiftRecordData, GiftRecordParams, TransactionItem, TransactionsData } from "@mfc/helpers/interfaces/exchangePoint";
import { debounce, formatNumber, isEmpty } from "@mfc/helpers/utils/common";
import InputSearchPoints from "@mfc/nobi-components/exchange-points/filter/InputSearch";
import IcBirdEmptyPoint from "@mfc/assests/icons/ic_bird_empty_receive_point.svg";
import EmptyPoint from "@mfc/nobi-components/exchange-points/empty/EmptyPoint";
import ReceiveTable from "@mfc/nobi-components/exchange-points/table/ReceiveTable";
import { useGetGiftRecord } from "@mfc/nobi-hooks/exchange-points/useGetGiftRecord";
import IcEmptyPoint from "@mfc/assests/icons/ic_empty_point.svg";
import { useGetBalance } from "@mfc/nobi-hooks/exchange-points/useGetBalance";
import PaymentPointsPopUp from "./popup/ExchangePointsPopUp";
import StatusExchangePointsPopUp from "./popup/StatusExchangePointsPopup";
import { useTranslations } from "next-intl";

let cancelToken: any;

const ReceivePoints = () => {
  const [requestGiftRecord] = useGetGiftRecord();
  const [requestBalance] = useGetBalance();
  const t = useTranslations();
  const [loading, setLoading] = useState<boolean>(true);
  const [dataGiftRecord, setDataGiftRecord] = useState<GiftRecordData | null>(null);
  const [term, setTerm] = useState<string>("");
  const [isAscCreatedDate, setIsAscCreatedDate] = useState<boolean>(true);
  const [showPopUp, setShowPopUp] = useState(false);
  const [showPopUpStatus, setShowPopUpStatus] = useState(false);
  const [myBalance, setMyBalance] = useState<any>(null);
  const [statusExchange, setStatusExchange] = useState<boolean | null>(null);
  const [valueExchange, setValueExchange] = useState<string | null>(null);
  const onGetGiftRecord = async (currentPage: number = 0, _term: string = '', isSortAsc: boolean = true) => {
    let params: GiftRecordParams = {
      giftType: CURRENCY.CCXU,
      sortBy: "createdDate",
      sort: isSortAsc ? SORT.DESC : SORT.ASC,
      page: currentPage,
      size: 10,
    }
    if (_term) {
      params = { ...params, term: _term?.trim() }
    }
    await requestGiftRecord(
      params,
      setLoading,
      (res: GiftRecordData) => {
        setDataGiftRecord(res as GiftRecordData);
      },
      () => {
      }
    ).then(r => {
    });
  }

  useEffect(() => {
    onGetGiftRecord(0, term, isAscCreatedDate).then(r => {
    });
  }, [term, isAscCreatedDate]);
  useEffect(() => {
    requestBalance(
      { currency: CURRENCY.CCXU },
      (res: BalanceData) => {
        setMyBalance(res.items);
      },
      () => {
      }
    ).then(r => {
    })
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
                  setShowPopUp(true);
                }} />
            </div>
          </div>

          <div className={"flex flex-col rounded bg-white p-3 md:p-5 gap-4"}>
            {/*------------------Tìm kiếm keyword---------------------------*/}
            <div className={"flex flex-col md:flex-row justify-between items-start md:items-center gap-3"}>
              <p className="w-full md:w-auto text-16-24 md:text-24-32 text-primary font-inter-700">{t("IDS_POINTS_WILL_RECEIVED")} </p>
              <InputSearchPoints
                value={term}
                setTerm={(value: string) => {
                  setTerm(value)
                }}
                placeholder={t("IDS_SEARCH_TASKS")}
              />
            </div>

            {/*----------------------Result Data--------------------------------*/}
            <div className={"flex flex-col"}>
              {/*----------------------Table điểm---------------------------------*/}
              {dataGiftRecord && !isEmpty(dataGiftRecord.items) ?
                <ReceiveTable
                  onSort={() => {
                    setIsAscCreatedDate(!isAscCreatedDate)
                  }}
                  data={dataGiftRecord}
                  isAscCreatedDate={isAscCreatedDate}
                  onCallBackData={onGetGiftRecord}
                />
                :
                term ?
                  <EmptyPoint
                    title={`${t("IDS_NO_RELATED_TASKS")} “${term}”`}
                    icon={IcEmptyPoint}
                  />
                  :
                  <EmptyPoint
                    title={t("IDS_NO_EARNED_POINTS_TASKS")}
                    content={t("IDS_CLASS_FOR_ME_NOTIFY_NEW_TASKS")}
                    icon={IcBirdEmptyPoint}
                  />
              }
            </div>
          </div>

        </div>
      )}
      <PaymentPointsPopUp
        showPopUp={showPopUp}
        setShowPopUp={setShowPopUp}
        totalPoint={myBalance?.CCXU?.currentBalance}
        setStatusExchange={setStatusExchange}
        setShowPopUpStatus={setShowPopUpStatus}
        setValueExchange={setValueExchange}
        onCallBackSuccess={() => {
          onGetGiftRecord(0, term, isAscCreatedDate).then(r => {
          });
        }}
      />
      <StatusExchangePointsPopUp
        showPopUpStatus={showPopUpStatus}
        setShowPopUpStatus={setShowPopUpStatus}
        statusExchange={statusExchange}
        valueExchange={valueExchange}
      />
    </div>
  );
};

export default ReceivePoints;
