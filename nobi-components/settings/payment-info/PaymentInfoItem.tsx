import { Radio } from "@mui/material";
import React from "react";
import { BankTransfer } from "@mfc/helpers/interfaces";
import { PaymentInfoLineItem } from "@mfc/nobi-components/settings/payment-info/PaymentInfoLineItem";
import { useTranslations } from "next-intl";

interface PaymentInfoItemProps {
  item: BankTransfer;
  itemSelected?: BankTransfer;
  onChooseItem: Function;
  onChangeInfo: Function;
}

export const PaymentInfoItem = ({ item, itemSelected, onChooseItem, onChangeInfo }: PaymentInfoItemProps) => {
  const t = useTranslations()
  return (
    <>
      <div className="flex items-center">
        <Radio
          checked={itemSelected?.id === item.id}
          onChange={() => onChooseItem(item)}
          sx={{
            color: "primary",
            "&.Mui-checked": { color: "primary" },
          }}
        />
        <div className="flex-1 flex flex-row items-start md:flex-row md:items-center gap-3 md:gap-5">
          <div className={"flex-1 flex flex-col md:px-5"}>
            <div className={"flex-1 flex flex-col gap-3 md:gap-3"}>
              <PaymentInfoLineItem label={t('IDS_ACCOUNT_NUMBER')} content={item.accountNo} />
              <PaymentInfoLineItem label={t('IDS_ACCOUNT_HOLDER')} content={item.accountName} />
              <PaymentInfoLineItem label={t('IDS_BANK')} content={item.bank.name} />
            </div>
            {itemSelected?.id === item.id &&
              <div className="md:text-16-24 text-14-20 italic text-button-primary font-inter-400 pt-1">
                {t('IDS_DEFAULT_PAYMENT_ACCOUNT')}
              </div>
            }
          </div>
          <span
            className="text-14-20 font-inter-400 text-primary underline cursor-pointer"
            onClick={() => onChangeInfo(item)}
          >
            {t('IDS_CHANGES')}
          </span>
        </div>
      </div>
      <Divider />

    </>
  )
}
const Divider = () => {
  return <div className={"border-t"}></div>
}