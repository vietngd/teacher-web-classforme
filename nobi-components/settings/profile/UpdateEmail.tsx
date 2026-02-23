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
import InputText from "@mfc/nobi-components/common/input/Text";
import { useCountDown } from "@mfc/nobi-hooks/account/useCountDown";
import ResendOtp from "@mfc/nobi-components/settings/profile/ResendOtp";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import Image from "next/image";
import { useTranslations } from "next-intl";

const UpdateEmail = () => {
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
    email: '',
    otp: ''
  });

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

  const onRequestOtp = async () => {
    await setSubmittedTime(Date.now());
    if (isValidData()) {
      requestOtp(
        { email: dataUpdate.email },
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
        { email: dataUpdate.email },
        setLoading,
        (data: any) => {
          setUserData(data);
          setCounterSendOtp((el) => el + 1);
          requestCountDown(COUNTDOWN_TIME);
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
          email: dataUpdate.email,
        },
      };
      requestSubmitOTP(
        dataRequest,
        setLoading,
        (data: any) => {
          dispatch(
            setToast({
              message: t('IDS_EMAIL_CHANGE_SUCCESS'),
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
      setStep((el) => el - 1);
      setCounterSendOtp(0);
      return;
    }
    router.back();
  };

  const disableBtnSubmit = () => {
    switch (step) {
      case 1:
        return isEmpty(dataUpdate.email);
      case 2:
        return isEmpty(dataUpdate.otp);
      default:
        return false;
    }
  };

  return (
    <div className="bg-white rounded-lg p-5">
      <div className="flex items-center text-primary text-24-32 font-inter-700 md:pb-5 pb-3 border-b gap-1">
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
        {t('IDS_UPDATE_EMAIL')}
      </div>
      <div className="md:pt-5 pt-3 flex flex-col md:gap-5 gap-3">
        <div>
          <InputText
            label={t('IDS_NEW_EMAIL')}
            placeholder={t('IDS_ENTER_EMAIL')}
            attribute={"email"}
            dataAttribute={dataUpdate["email"]}
            setData={setDataUpdate}
            data={dataUpdate}
            isRequired={true}
            validate={validate}
            setValidate={setValidate}
            submittedTime={submittedTime}
            disabled={step != 1}
            hiddenMsgError={true}
            rules={[{ pattern: PATTERN_REGEX.EMAIL, message: t('IDS_INVALID_EMAIL_FORMAT') }]}
          />

          {
            step < 2 && (
              <div className="flex flex-col md:flex-row md:gap-5 md:mt-1 gap-3">
                <div className={"label w-[180px]"}></div>
                <div className="flex flex-col">
                  <div className="text-14-20 italic font-inter-400 flex-1">
                    {t('IDS_ENTER_NEW_EMAIL')}
                  </div>
                  <div className="text-14-20 italic font-inter-400 flex-1">
                    {t('IDS_SEND_NEW_EMAIL_OTP')}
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
                placeholder=""
                attribute={"otp"}
                dataAttribute={dataUpdate["otp"]}
                setData={setDataUpdate}
                data={dataUpdate}
                isRequired={true}
                validate={validate}
                setValidate={setValidate}
                submittedTime={submittedTime}
                hiddenMsgError={true}
                rules={[{ pattern: /.{6,}/, message: t('IDS_OTP_MIN_6_CHARACTERS') },]}
              />
              <ResendOtp countDown={countDown} counterSendOtp={counterSendOtp} handleResendOtp={handleResendOtp} />
            </div>
          )
        }

        <div className="flex flex-col md:flex-row md:gap-5">
          <div className={"label w-[180px]"}></div>
          <div className="flex gap-3">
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

export default UpdateEmail;
