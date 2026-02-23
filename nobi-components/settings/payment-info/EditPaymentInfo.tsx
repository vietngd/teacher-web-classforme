import { useAppDispatch } from "@mfc/redux/hooks";
import React, { useEffect, useState } from "react";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import InputText from "@mfc/nobi-components/common/input/Text";
import { BankTransfer } from "@mfc/helpers/interfaces";
import InputSearch from "@mfc/nobi-components/common/input/InputSearch";
import { useGetBanks } from "@mfc/nobi-hooks/payments-info/useGetBanks";
import { convertDataSelect, isEmpty } from "@mfc/helpers/utils/common";
import { useSaveMyPayment } from "@mfc/nobi-hooks/payments-info/useSaveMyPayment";
import { setToast } from "@mfc/redux/slices/common";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { PATTERN_REGEX } from "@mfc/helpers/constants/constants";
import InputNumber from "@mfc/nobi-components/common/input/InputNumber";
import { useDeletePayment } from "@mfc/nobi-hooks/payments-info/useDeletePayment";
import DialogNotification from "@mfc/nobi-components/common/dialog/DialogNotification";
import DialogConfirm from "@mfc/nobi-components/common/dialog/DialogConfirm";
import Image from "next/image";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { useTranslations } from "next-intl";

interface PaymentInfoProps {
  myPayments?: Array<BankTransfer>;
  paymentInfo: BankTransfer;
  isShowCreate: boolean;
  isShowUpdate: boolean;
  onCallBack: Function;
  onCancel: Function;
}

const EditPaymentInfo = (props: PaymentInfoProps) => {
  const t = useTranslations()
  const {
    myPayments,
    paymentInfo,
    onCallBack,
    onCancel,
    isShowCreate = false,
    isShowUpdate = false,
  } = props;
  const dispatch = useAppDispatch();
  const [requestGetBanks] = useGetBanks();
  const [requestSaveMyPayment] = useSaveMyPayment();
  const [requestDeletePayment] = useDeletePayment();

  const [loading, setLoading] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [isOpenNotiDialog, setIsOpenNotiDialog] = useState<boolean>(false);
  const [isOpenCancelDialog, setIsOpenCancelDialog] = useState<boolean>(false);

  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [validate, setValidate] = useState<any>({
    accountNo: {
      error: false,
      message: '',
      checkRules: false,
    },
    accountName: {
      error: false,
      message: '',
      checkRules: false,
    }
  });
  const [listBank, setListBank] = useState<Array<any>>([]);

  const [dataPayment, setDataPayment] = useState<any>({
    accountName: "",
    accountNo: "",
    bank: {
      "id": 0,
      "code": "",
      "name": "",
      "shortName": "",
    },
    isDefault: false
  });

  const onSetDefaultValue = () => {
    setDataPayment((prev: any) => {
      prev['accountNo'] = paymentInfo?.accountNo ?? '';
      prev['accountName'] = paymentInfo?.accountName ?? '';
      prev['bank'] = {
        ...paymentInfo?.bank,
        value: paymentInfo?.bank?.id ?? '',
        title: paymentInfo?.bank?.name ?? '',
      }
      prev['isDefault'] = paymentInfo?.isDefault ?? false;
      prev['id'] = paymentInfo?.id ?? null;
      return { ...prev };
    });
  }

  // ---------------------start validate---------------------------
  const onCheckState = () => {
    let isValidState = false;
    if (dataPayment?.accountName && dataPayment?.accountNo && dataPayment?.bank.name) {
      isValidState = true;
    }
    return isValidState;
  };

  const isValidData = () => {
    let allRequestOK = true;
    setValidate({ ...validate });
    for (let i = 0; i < Object.values(validate).length; i++) {
      const it: any = Object.values(validate)[i];
      if (it.checkRules === true) {
        dispatch(
          setToast({
            message: it.message,
            type: "error",
            show: true,
          })
        );
        allRequestOK = false;
        break;
      }
    }
    return allRequestOK;
  };
  // ---------------------end validate---------------------------

  // ---------------------start call api---------------------------
  const onSaveMyPayment = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData()) {
      const payload: any = {
        "accountNo": dataPayment.accountNo,
        "accountName": dataPayment.accountName,
        "bankId": dataPayment.bank.value,
        "isDefault": !isEmpty(myPayments) ? dataPayment.isDefault : true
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
        paymentInfo?.id ?? null,
      ).then(r => {
      })
    }
  };

  const onDeleteMyPayment = async () => {
    requestDeletePayment(
      paymentInfo.id,
      setLoading,
      async (res: any) => {
        setIsOpenNotiDialog(true);
        setTimeout(() => {
          setIsOpenNotiDialog(false);
          onCallBack();
        }, 2000);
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
    ).then(r => {
    })
  };
  // ---------------------end call api---------------------------

  const onOpenDialogDelete = () => {
    if (myPayments?.length == 1) {
      dispatch(
        setToast({
          message: t('IDS_CANNOT_DELETE_DEFAULT_ACCOUNT'),
          type: "error",
          show: true,
        })
      );
      return;
    }
    setIsOpenDeleteDialog(true);
  };

  // ---------------------start useEffect---------------------------
  useEffect(() => {
    if (paymentInfo) onSetDefaultValue();
  }, [paymentInfo]);

  useEffect(() => {
    requestGetBanks(
      (res: any) => {
        setListBank(convertDataSelect(res.items));
      }
    ).then(r => {
    });
  }, []);
  // ---------------------end useEffect---------------------------

  return (
    <>
      <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700 pb-5 border-b gap-1">
        {
          !isEmpty(myPayments) &&
          <Image
            alt=""
            src={CaretLeft}
            width={24}
            height={24}
            className={"cursor-pointer w-4 h-4 md:w-6 md:h-6"}
            onClick={() => {
              setIsOpenCancelDialog(true);
            }}
          />
        }
        {isShowCreate && isEmpty(myPayments) ?
          t('IDS_PAYMENT_INFO') :
          isShowCreate ?
            t('IDS_ADD_PAYMENT_INFO') :
            t('IDS_UPDATE_PAYMENT_INFO')
        }
      </div>

      <div className="pt-5 flex flex-col gap-3">
        <InputNumber
          label={t('IDS_ACCOUNT_NUMBER')}
          placeholder={t('IDS_ENTER_ACCOUNT_NUMBER')}
          attribute={"accountNo"}
          dataAttribute={dataPayment["accountNo"]}
          setData={setDataPayment}
          data={dataPayment}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          submittedTime={submittedTime}
          hiddenMsgError={true}
        />
        <InputText
          label={t('IDS_ACCOUNT_HOLDER')}
          placeholder={t('IDS_ENTER_ACCOUNT_HOLDER')}
          attribute={"accountName"}
          dataAttribute={dataPayment["accountName"]}
          setData={setDataPayment}
          data={dataPayment}
          disabled={false}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          submittedTime={submittedTime}
          hiddenMsgError={true}
          itemsPlace={"items-start"}
        />

        <InputSearch
          label={t('IDS_BANK')}
          placeholder={t('IDS_ENTER_BANK')}
          attribute={"bank"}
          dataAttribute={dataPayment["bank"]}
          setData={setDataPayment}
          data={dataPayment}
          disabled={false}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          submittedTime={submittedTime}
          listSource={listBank ?? []}
          hiddenMsgError={true}
        />

        {
          isShowCreate && !isEmpty(myPayments) ?
            <div className="flex flex-col md:flex-row gap-5">
              <div className={"label w-[180px]"}></div>
              <div className="flex gap-3">
                <CustomCheckbox
                  alignItems="center"
                  disable={paymentInfo?.isDefault ?? false}
                  label={<div className="md:text-16-24 text-14-20">{t('IDS_SET_DEFAULT_ACCOUNT')}</div>}
                  onClickCheckBox={(e: any) => {
                    setDataPayment((prev: any) => {
                      prev["isDefault"] = e.target.checked;
                      return { ...prev };
                    });
                  }}
                  checkbox={dataPayment["isDefault"]}
                />
              </div>
            </div>
            :
            <></>
        }

        {/*ACTION SAVE PAYMENT INFO*/}
        <div className="flex flex-col md:flex-row gap-5">
          <div className={"label w-[180px]"}></div>
          <div className="flex gap-3">
            {isShowUpdate && !paymentInfo?.isDefault &&
              <ButtonCommon
                title={t('IDS_DELETE_ACCOUNT')}
                size={"s"}
                onClick={() => {
                  onOpenDialogDelete()
                }}
                disabled={false}
                bgOnHover={"#EC3A39"}
                buttonType={"gray"}
                borderType={"red-border"}
              />
            }
            <ButtonCommon
              title={t('IDS_SAVE_INFO')}
              size={"s"}
              onClick={() => {
                onSaveMyPayment().then(r => {
                })
              }}
              disabled={loading || !onCheckState()}
              bgOnHover={onCheckState() ? "#FD7D9E" : "#B0B0B0"}
              buttonType={onCheckState() ? "secondary" : "gray"}
            />
          </div>
        </div>

        <DialogConfirm
          open={isOpenDeleteDialog}
          title={t('IDS_CONFIRM_DELETE_PAYMENT_INFO')}
          content={""}
          handleClose={() => {
            setIsOpenDeleteDialog(false);
          }}
          handleConfirm={() => {
            onDeleteMyPayment().then(r => {
            });
            setIsOpenDeleteDialog(false);
          }}
        />

        <DialogNotification
          open={isOpenNotiDialog}
          title={t('IDS_DELETE_PAYMENT_INFO')}
          handleClose={() => {
          }}
        />

        <DialogConfirm
          open={isOpenCancelDialog}
          title={t('IDS_CONFIRM_CANCEL_CHANGES')}
          content={""}
          handleClose={() => {
            setIsOpenCancelDialog(false);
          }}
          handleConfirm={() => {
            setIsOpenCancelDialog(false);
            // onSetDefaultValue();
            onCancel();
          }}
        />
      </div>
    </>
  );
};

export default EditPaymentInfo;
