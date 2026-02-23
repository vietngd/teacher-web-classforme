import {
  getProfile,
} from "@mfc/helpers/api/account";
import { COUNTDOWN_TIME, PATTERN_REGEX } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { useRouter } from "next/router";
import React, { useState } from "react";
import InputNumber from "@mfc/nobi-components/common/input/InputNumber";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useRequestOTP } from "@mfc/nobi-hooks/account/useRequestOtp";
import { useSubmitOTP } from "@mfc/nobi-hooks/account/useSubmitOtp";
import { useCountDown } from "@mfc/nobi-hooks/account/useCountDown";
import ResendOtp from "@mfc/nobi-components/settings/profile/ResendOtp";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import Image from "next/image";
import { useTranslations } from "next-intl";

const UpdatePhoneNumber = () => {
  const t = useTranslations()
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [requestOtp] = useRequestOTP();
  const [requestSubmitOTP] = useSubmitOTP();
  const { countDown, requestCountDown } = useCountDown();

  const [loading, setLoading] = useState<boolean>(false);
  const [userData, setUserData] = useState<any>();
  const [step, setStep] = useState<number>(1);
  const [counterSendOtp, setCounterSendOtp] = useState<number>(0);
  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [validate, setValidate] = useState<any>({});

  const [dataUpdate, setDataUpdate] = useState<any>({
    phoneNumber: '',
    otp: ''
  });

  const isValidData = () => {
    let allRequestOK = true;
    setValidate({ ...validate });
    Object.values(validate).forEach((it: any) => {
      if (it.isError === true) {
        allRequestOK = false;
      }
    });
    return allRequestOK;
  };

  const onRequestOtp = async () => {
    await setSubmittedTime(Date.now());
    if (isValidData()) {
      requestOtp(
        { phone: dataUpdate.phoneNumber },
        setLoading,
        (data: any) => {
          setUserData(data);
          setStep((el) => el + 1);
          setCounterSendOtp((el) => el + 1);
          requestCountDown(COUNTDOWN_TIME);
          setValidate({});
          setSubmittedTime(null);
        },
        (error: any) => {
        }
      ).then(r => {
      });
    }
  };

  const handleResendOtp = async () => {
    if (countDown === 0) {
      requestOtp(
        { phone: dataUpdate.phoneNumber },
        setLoading,
        (data: any) => {
          setUserData(data);
          requestCountDown(COUNTDOWN_TIME);
          setCounterSendOtp((el) => el + 1);
        },
        (error: any) => {
        },
      ).then(r => {
      });
    }
  };

  const submitOtp = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData()) {
      let dataRequest = {
        auth: {
          secret: dataUpdate.otp,
          token: userData?.token,
        },
        data: {
          phone: dataUpdate.phoneNumber,
        },
      };
      requestSubmitOTP(
        dataRequest,
        setLoading,
        (data: any) => {
          dispatch(
            setToast({
              message: t('IDS_PHONE_CHANGE_SUCCESS'),
              type: "success",
              show: true,
            })
          );
          getProfileAsync();
          router.back();
        },
        (error: any) => {
        }
      ).then(r => {
      });
    }
  };

  const getProfileAsync = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error) {
    }
  };

  const backStep = () => {
    if (step > 1) {
      setValidate({});
      setSubmittedTime(null);
      setCounterSendOtp(0);
      setStep((el) => el - 1);
      return;
    }
    router.back();
  };

  const disableBtnSubmit = () => {
    switch (step) {
      case 1:
        return isEmpty(dataUpdate.phoneNumber);
      case 2:
        return isEmpty(dataUpdate.otp);
      default:
        return false;
    }
  };

  return (
    <div className="bg-white rounded-lg p-2 md:p-5">
      <div className="flex items-center text-primary text-20-28 md:text-24-32 font-inter-700 pb-3 md:pb-5 border-b gap-1">
        <Image
          alt=""
          src={CaretRight}
          width={24}
          height={24}
          className={"rotate-180 cursor-pointer"}
          onClick={() => {
            backStep();
          }}
        />
        {t('IDS_UPDATE_PHONE_NUMBER')}
      </div>
      <div className="pt-3 md:pt-5 flex flex-col gap-3 md:gap-5">
        <div>
          <InputNumber
            label={t('IDS_NEW_PHONE_NUMBER')}
            placeholder={t('IDS_ENTER_PHONE_NUMBER')}
            attribute={"phoneNumber"}
            dataAttribute={dataUpdate["phoneNumber"]}
            setData={setDataUpdate}
            data={dataUpdate}
            isRequired={true}
            validate={validate}
            setValidate={setValidate}
            submittedTime={submittedTime}
            disabled={step != 1}
            hiddenMsgError={true}
            rules={[{ pattern: PATTERN_REGEX.PHONE, message: t('IDS_INVALID_PHONE_FORMAT') }]}
          />

          {
            step < 2 && (
              <div className="flex flex-col md:flex-row md:gap-5 mt-3 md:mt-1">
                <div className="label w-0 md:w-[180px]"></div>
                <div className="flex flex-col">
                  <div className="text-14-20 italic font-inter-400 flex-1">
                    {t('IDS_ENTER_NEW_PHONE_NUMBER')}
                  </div>
                  <div className="text-14-20 italic font-inter-400 flex-1">
                    {t('IDS_SEND_NEW_PHONE_OTP')}
                  </div>
                </div>
              </div>
            )
          }
        </div>

        {
          step > 1 && (
            <div>
              <InputNumber
                label={t('IDS_OTP')}
                placeholder={t('IDS_PLEASE_ENTER_OTP')}
                attribute={"otp"}
                dataAttribute={dataUpdate["otp"]}
                setData={setDataUpdate}
                data={dataUpdate}
                isRequired={true}
                validate={validate}
                setValidate={setValidate}
                hiddenMsgError={true}
                submittedTime={submittedTime}
                rules={[{ pattern: /.{6,}/, message: t('IDS_OTP_MIN_6_CHARACTERS') }]}
              />
              <ResendOtp countDown={countDown} counterSendOtp={counterSendOtp} handleResendOtp={handleResendOtp} />
            </div>
          )
        }

        <div className="flex md:gap-5">
          <div className="label w-1/2 md:w-[180px]"></div>
          <div className="flex w-1/2 gap-3">
            <ButtonCommon
              title={step == 1 ? t('IDS_SEND_OTP') : t('IDS_SAVE_CHANGES')}
              size={"s"}
              onClick={() => {
                if (step == 1) {
                  onRequestOtp().then(r => {
                  });
                  return;
                }
                submitOtp().then(r => {
                });
              }}
              disabled={loading || disableBtnSubmit()}
              bgOnHover={disableBtnSubmit() ? "#B0B0B0" : "#FD7D9E"}
              buttonType={disableBtnSubmit() ? "gray" : "secondary"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatePhoneNumber;
