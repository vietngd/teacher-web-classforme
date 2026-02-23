import InputText from "@mfc/nobi-components/common/input/Text";
import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import React, { useMemo, useState } from "react";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useOtpAuthenForgotPassword } from "@mfc/nobi-hooks/account/useForgotPassword";
import { isEmailValid } from "@mfc/helpers/utils/common";
import { isPhoneNumberValid } from "@mfc/helpers/utils/validate";
import Image from "next/image";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import ResendOtp from "@mfc/nobi-components/settings/profile/ResendOtp";
import { useTranslations } from "next-intl";

interface Props {
  data: any;
  setData: any;
  sendOtpAsync: any;
  loading: boolean;
  setLoading: Function;
  onSuccess: Function;
  onCancelForm: Function;
  countDown: number;
  counterSendOtp: number;
}

const OtpAuthen = (props: Props) => {
  const { countDown, data, setData, loading, setLoading, sendOtpAsync, onSuccess, onCancelForm, counterSendOtp } = props;
  const t = useTranslations()
  const dispatch = useAppDispatch();
  const [requestOtpAuthen] = useOtpAuthenForgotPassword();
  const [submittedTime, setSubmittedTime] = useState<any>(null);

  const continuteForgot = async () => {
    await setSubmittedTime(Date.now());
    if (!data['otp']) {
      dispatch(
        setToast({
          message: t('IDS_INVALID_OTP'),
          type: "error",
          show: true,
          duration: 5000
        })
      )
      return;
    }
    if (isEmailValid(data['phoneOrEmail']) || isPhoneNumberValid(data['phoneOrEmail'])) {
      let dataRequest: any = {
        token: data['token'],
        secret: data['otp'],
      };
      await requestOtpAuthen(
        dataRequest,
        setLoading,
        () => {
          onSuccess();
        },
        () => {
        },
      )

      return;
    } else {
      dispatch(
        setToast({
          message: t('IDS_INVALID_PHONE_EMAIL'),
          type: "error",
          show: true,
          duration: 5000
        })
      )
    }

  };

  const disableButton = useMemo(() => {
    return !data['phoneOrEmail'] || !data['otp'];
  }, [data]);


  return (
    <div className="">
      <div className="flex items-center text-primary text-20-28 md:text-24-32 font-inter-700 pb-3 md:pb-5 border-b gap-1">
        <Image
          alt=""
          src={CaretRight}
          width={24}
          height={24}
          className={"rotate-180 cursor-pointer"}
          onClick={() => {
            onCancelForm()
          }}
        />
        {t('IDS_FORGOT_PASSWORD')}
      </div>
      <div className="pt-3 md:pt-5 flex flex-col gap-3 md:gap-5">
        <div>
          <InputText
            label={t('IDS_PHONE_EMAIL')}
            placeholder={t('IDS_ENTER_PHONE_EMAIL')}
            attribute={"phoneOrEmail"}
            dataAttribute={data["phoneOrEmail"]}
            setData={setData}
            data={data}
            isRequired={true}
            validate={() => {
            }}
            setValidate={() => {
            }}
            hiddenMsgError={true}
            disabled
            submittedTime={submittedTime}
          />
          <div className="flex md:gap-5 mt-1">
            <div className={"label w-[180px] hidden md:inline-block"}></div>
            <div className="text-14-20 italic font-inter-400 flex-1">
              {t('IDS_ENTER_PHONE_EMAIL_TO_RESET_PASSWORD')}
            </div>
          </div>
        </div>

        <div>
          <InputText
            label={t('IDS_OTP')}
            placeholder={t('IDS_PLEASE_ENTER_OTP')}
            attribute={"otp"}
            dataAttribute={data["otp"]}
            setData={setData}
            data={data}
            isRequired={true}
            validate={() => {
            }}
            setValidate={() => {
            }}
            hiddenMsgError={true}
            submittedTime={submittedTime}
          />
          <ResendOtp countDown={countDown} counterSendOtp={counterSendOtp} handleResendOtp={() => {
            sendOtpAsync(
              (res: any) => {
                setData((prev: any) => {
                  prev['token'] = res.token;
                  return { ...prev };
                })
              }
            )
          }} />
        </div>

        <div className="flex md:gap-5">
          <div className="label w-1/2 md:w-[180px]"></div>
          <div className="flex w-/2 md:gap-1">
            <ButtonCommon
              title={t('IDS_CONTINUE')}
              size={"s"}
              onClick={continuteForgot}
              disabled={loading || disableButton}
              bgOnHover={(loading || disableButton) ? "#B0B0B0" : "#FD7D9E"}
              buttonType={(loading || disableButton) ? "gray" : "secondary"}
            />
          </div>
        </div>
      </div>
    </div>

  );

};

export default OtpAuthen;
