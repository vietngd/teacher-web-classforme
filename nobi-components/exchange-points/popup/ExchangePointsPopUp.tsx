import React, { useEffect, useState } from "react";
import { Dialog, DialogActions, DialogContent } from "@mui/material";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import CloseIcon from "@mfc/assests/icons/ic_x_circle.svg";
import ExchangePointTextField from "../text-field/ExchangePointTextField";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { isValidTimeFormat, timeHandle } from "@mfc/helpers/utils/calendar";
import { setToast } from "@mfc/redux/slices/common";
import { useGetExchangePackage } from "@mfc/nobi-hooks/exchange-points/useGetExchangePackage";
import { CURRENCY } from "@mfc/helpers/constants/constants";
import { BalanceData, BalanceParams, ExchangeItem, ExchangePackageData } from "@mfc/helpers/interfaces/exchangePoint";
import { formatNumber, formatPrice, isEmpty } from "@mfc/helpers/utils/common";
import { ExchangePointItem } from "@mfc/nobi-components/exchange-points/components/ExchangePointItem";
import { useGetBalance } from "@mfc/nobi-hooks/exchange-points/useGetBalance";
import { usePostConfirmExchangePoints } from "@mfc/nobi-hooks/exchange-points/usePostExchangePoints";
import { useTranslations } from "next-intl";

interface Props {
  showPopUp?: boolean;
  setShowPopUp: Function;
  totalPoint: number | undefined;
  setStatusExchange: Function;
  setShowPopUpStatus: Function;
  setValueExchange: Function;
  onCallBackSuccess: Function;
}

const convertData = (lst: any) => {
  let arr: any = [];
  if (lst && lst.length) {
    lst.map((it: any, idx: any) => {
      arr.push({
        ...it,
        id: idx + 1
      })
    });
  }
  return arr;
};

const PaymentPointsPopUp = ({ showPopUp = false, setShowPopUp, totalPoint, setStatusExchange, setShowPopUpStatus, setValueExchange, onCallBackSuccess }: Props) => {
  const [requestExchangePackage] = useGetExchangePackage();
  const [requestConfirmExchangePoint] = usePostConfirmExchangePoints()
  const [listPackage, setListPackage] = useState<Array<ExchangeItem>>([]);
  const [selectedValue, setSelectedValue] = useState<ExchangeItem | null>(null);
  const t = useTranslations();
  useEffect(() => {
    requestExchangePackage(
      { currency: CURRENCY.CCXU },
      (res: ExchangePackageData) => {
        setListPackage(convertData(res.items));
      },
      () => {
      },
    ).then(r => {
    })
  }, []);


  const onSelectedItem = (data: ExchangeItem) => {
    if (data.id == selectedValue?.id) {
      setSelectedValue(null);
      return;
    }
    setSelectedValue(data);
  };
  const handleSubmit = async () => {
    if (!isEmpty(selectedValue)) {
      await requestConfirmExchangePoint({
        fromCurrency: selectedValue?.fromCurrency || "",
        toCurrency: selectedValue?.toCurrency || "",
        changeFromAmount: selectedValue?.changeFromAmount || 0,
        changeToAmount: selectedValue?.changeToAmount || 0,
        signature: selectedValue?.signature || "",
        exchangeBy: "AEP"
      }, () => {
        onCallBackSuccess();
        setStatusExchange(true);
        setValueExchange(`${selectedValue?.changeToAmount ? formatPrice(selectedValue?.changeToAmount, " VND") : ''}`);
      }, () => {
        setStatusExchange(false);
      }
      )
    }
    setShowPopUp(false);
    setShowPopUpStatus(true);
  }

  const disableButton = React.useMemo(() => {
    return !selectedValue
  }, [selectedValue]);

  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setShowPopUp(false);
      }}
      noBg
      open={showPopUp}
      titleCustom={
        <p className="text-16-24 md:text-24-32 text-primary font-inter-700 text-center">{t("IDS_REDEEM_REWARD_POINTS")} </p>
      }
      footer={
        <div className="flex flex-row gap-3 justify-center items-center">
          <div className="">
            <ButtonCommon
              bgOnHover="#049342"
              onClick={() => setShowPopUp(false)}
              size="l"
              buttonType="primary"
              title={t("IDS_CANCEL")}
              disabled={false}
            />
          </div>
          <div className="">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={handleSubmit}
              size="l"
              buttonType={disableButton ? "gray" : "secondary"}
              title={t("IDS_CONFIRM")}
              disabled={disableButton}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-4 w-full">
        <div className="flex flex-col items-center gap-4">
          <span className="text-14-20 md:text-16-24 text-gray-5c5c5c font-inter-400 text-center">
          {t("IDS_YOU_HAVE")} <span className={"font-inter-700"}>{`${totalPoint ? formatNumber(totalPoint) : 0}`}</span> {t("IDS_POINTS_AVAILABLE")}
          </span>
        </div>

        <div className={"w-full grid grid-cols-2 gap-2 md:gap-x-4 md:gap-y-6 md:px-8 mb-2 lg:mb-0"}>
          {
            !isEmpty(listPackage) && listPackage.map((item: ExchangeItem, index: number) => {
              return (
                <ExchangePointItem
                  key={index}
                  data={item}
                  selectedItem={selectedValue}
                  onSelectedItem={onSelectedItem}
                />
              )
            })
          }
        </div>

      </div>
    </DialogCommon>
  );
};

export default PaymentPointsPopUp;