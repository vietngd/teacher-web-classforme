import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { BankTransfer } from "@mfc/helpers/interfaces";
import React, { useEffect, useState } from "react";
import { PaymentInfoLineItem } from "@mfc/nobi-components/settings/payment-info/PaymentInfoLineItem";
import { PaymentInfoItem } from "@mfc/nobi-components/settings/payment-info/PaymentInfoItem";
import { Radio } from "@mui/material";
import { isEmpty } from "@mfc/helpers/utils/common";
import { setToast } from "@mfc/redux/slices/common";
import { useSaveMyPayment } from "@mfc/nobi-hooks/payments-info/useSaveMyPayment";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useTranslations } from "next-intl";

interface ListPaymentProps {
  myPayments: Array<BankTransfer>;
  itemSelected: BankTransfer;
  setIsShowUpdate: Function;
  setIsShowCreate: Function;
  onChooseItem: Function;
  onCallBack: Function;
  onChangeInfo: Function;
}

const ListPayment = (props: ListPaymentProps) => {
  const {
    myPayments,
    itemSelected,
    setIsShowUpdate,
    setIsShowCreate,
    onChooseItem,
    onCallBack,
    onChangeInfo
  } = props;
  const t = useTranslations()
  const [requestSaveMyPayment] = useSaveMyPayment();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState<boolean>(false);

  const onCreateMyPayment = async () => {
    const payload: any = {
      "accountNo": itemSelected.accountNo,
      "accountName": itemSelected.accountName,
      "bankId": itemSelected.bank?.id,
      "isDefault": true
    };
    requestSaveMyPayment(
      payload,
      setLoading,
      async (res: any) => {
        dispatch(
          setToast({
            message: t('IDS_SAVE_SUCCESS'),
            type: "success",
            show: true,
          })
        );
        onCallBack();
      },
      (error: any) => {
        dispatch(
          setToast({
            message: error?.data?.message,
            type: "error",
            show: true,
          })
        );
      },
      itemSelected?.id,
    ).then(r => {
    })
  };

  useEffect(() => {
    if (!isEmpty(myPayments)) {
      let itemDefault: any = myPayments.find((element) => element.isDefault);
      onChooseItem(itemDefault);
      onChangeInfo(itemDefault);
    }
  }, [myPayments]);

  const actionsButton = (isOnlyOnePayment: boolean, id: number) => {
    return (
      <div className="flex items-center gap-5">
        {
          !isOnlyOnePayment &&
          <Radio className={"hidden md:inline-block opacity-0"} />
        }
        <div className={"flex-1 flex flex-col items-start md:flex-row md:items-center gap-5"}>
          <div className={"label hidden md:flex w-[180px]"}></div>
          <div className="flex gap-3 flex-1 w-full">
            <ButtonCommon
              title={t('IDS_ADD_ACCOUNT')}
              size={"s"}
              onClick={() => {
                setIsShowCreate(true);
              }}
              disabled={false}
              bgOnHover={"bg-white"}
              buttonType={"primary-border"}
              variant={"outlined"}
            />
            <ButtonCommon
              title={myPayments.length > 1 ? t('IDS_SAVE_INFO') : t('IDS_EDIT_INFO')}
              size={"s"}
              onClick={() => {
                if (myPayments.length == 1) {
                  setIsShowUpdate(true);
                  return;
                }
                onCreateMyPayment().then(r => {
                });
              }}
              disabled={false}
              bgOnHover={"#FD7D9E"}
              buttonType={"secondary"}
            />
          </div>
        </div>

      </div>
    )
  }

  if (myPayments?.length == 1) {
    return (
      <>
        <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700 pb-5 border-b gap-1">
          {t('IDS_PAYMENT_INFO')}
        </div>
        {
          !isEmpty(myPayments) &&
          <div className="pt-5 flex flex-col gap-5">
            <div>
              <div className="flex flex-col gap-3">
                <PaymentInfoLineItem label={"Số tài khoản"} content={myPayments[0].accountNo} />
                <PaymentInfoLineItem label={"Chủ tài khoản"} content={myPayments[0].accountName} />
                <PaymentInfoLineItem label={"Ngân hàng"} content={myPayments[0]?.bank?.name} />
              </div>
              {/*<div className="text-16-24 italic font-inter-400 pt-1">{"Tài khoản mặc định"}</div>*/}
            </div>

            {/*ACTION SAVE PAYMENT INFO*/}
            {
              actionsButton(true, myPayments[0]?.id)
            }
          </div>
        }
      </>

    );
  }

  return (
    <>
      <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700 pb-5 border-b gap-1">
        {t('IDS_PAYMENT_INFO')}
      </div>
      <div className="pt-5 flex flex-col gap-5">
        {
          !isEmpty(myPayments) &&
          <div className="flex flex-col gap-5">
            {
              myPayments?.length && myPayments.map((item, index) => {
                return (
                  <PaymentInfoItem
                    key={index}
                    item={item}
                    itemSelected={itemSelected}
                    onChooseItem={onChooseItem}
                    onChangeInfo={(item: BankTransfer) => {
                      onChangeInfo(item);
                      setIsShowUpdate(true);
                    }}
                  />
                )
              })
            }
            {/*ACTION SAVE PAYMENT INFO*/}
            {
              actionsButton(false, itemSelected?.id)
            }
          </div>
        }
      </div>
    </>
  )
};
export default ListPayment;
