import EditPaymentInfo from "@mfc/nobi-components/settings/payment-info/EditPaymentInfo";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useEffect, useState } from "react";
import { BankTransfer } from "@mfc/helpers/interfaces";
import ListPayment from "@mfc/nobi-components/settings/payment-info/ListPayment";
import { useGetMyPaymentsInfo } from "@mfc/nobi-hooks/payments-info/useGetMyPaymentsInfo";

const PaymentsInfo = () => {
  const [requestGetPayments] = useGetMyPaymentsInfo();
  const [loading, setLoading] = useState<boolean>(true);
  const [isShowCreate, setIsShowCreate] = useState<boolean>(false);
  const [isShowUpdate, setIsShowUpdate] = useState<boolean>(false);
  const [myPayments, setMyPayments] = useState<Array<BankTransfer>>([]);
  const [paymentSelected, setPaymentSelected] = useState<any>(null);
  const [paymentInfoEdit, setPaymentInfoEdit] = useState<any>(null);

  const getListPayments = () => {
    requestGetPayments(
      setLoading,
      (res: any) => {
        if (isEmpty(res.items)) {
          setIsShowCreate(true);
          return;
        }
        setMyPayments(res?.items.sort((a: BankTransfer, b: BankTransfer) => {
          if (b.isDefault) {
            return 1;
          }
          return -1;
        }));
      }
    ).then(r => {
    });
  };

  const onCancelForm = () => {
    if (isShowCreate) return setIsShowCreate(false);
    if (isShowUpdate) return setIsShowUpdate(false);
  };

  useEffect(() => {
    getListPayments();
  }, []);

  return (
    <div className="bg-white rounded-lg p-2 md:p-5">
      {
        (isShowCreate || isShowUpdate) &&
        <EditPaymentInfo
          myPayments={myPayments}
          paymentInfo={isShowUpdate ? paymentInfoEdit : null}
          isShowUpdate={isShowUpdate}
          isShowCreate={isShowCreate}
          onCallBack={() => {
            getListPayments();
            onCancelForm();
          }}
          onCancel={() => {
            onCancelForm();
          }}
        />
      }
      {
        !isShowCreate && !isShowUpdate &&
        <ListPayment
          myPayments={myPayments}
          itemSelected={paymentSelected}
          setIsShowUpdate={setIsShowUpdate}
          setIsShowCreate={setIsShowCreate}
          onCallBack={() => {
            getListPayments();
          }}
          onChooseItem={(item: BankTransfer) => {
            setPaymentSelected(item);
          }}
          onChangeInfo={(item: BankTransfer) => {
            setPaymentInfoEdit(item);
          }}
        />
      }
    </div>
  );
};
export default PaymentsInfo;