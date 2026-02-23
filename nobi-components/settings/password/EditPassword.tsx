import InputText from "@mfc/nobi-components/common/input/Text";
import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import React, { useMemo, useState } from "react";
import InputPassword from "@mfc/nobi-components/common/input/Password";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useChangePassword, useSendOTP } from "@mfc/nobi-hooks/account/useChangePassword";
import CustomLink from "@mfc/nobi-components/common/CustomLink";
import { useRouter } from "next/router";
import { useCountDown } from "@mfc/nobi-hooks/account/useCountDown";
import { COUNTDOWN_TIME } from "@mfc/helpers/constants/constants";
import ResendOtp from "@mfc/nobi-components/settings/profile/ResendOtp";
import { useTranslations } from "next-intl";

const EditPassword = () => {
  const t = useTranslations()
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [requestSendOTP] = useSendOTP();
  const [requestChangePassword] = useChangePassword();
  const [loading, setLoading] = useState<boolean>(false);
  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [validate, setValidate] = useState<any>({});
  const [showOtp, setShowOtp] = useState<boolean>(false);
  const { countDown, requestCountDown } = useCountDown();
  const [counterSendOtp, setCounterSendOtp] = useState<number>(0);


  const [data, setData] = useState<any>({
    passwordOld: '',
    passwordNew: '',
    passwordNewConfirm: '',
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
        return false;
      }
    }
    if (data["passwordNew"] != data["passwordNewConfirm"]) {
      dispatch(
        setToast({
          message: t('IDS_NEW_PASSWORDS_DO_NOT_MATCH'),
          type: "error",
          show: true,
          duration: 5000
        })
      )
      return false;
    }
    return allRequestOK;
  };

  const disableButton = useMemo(() => {
    let isInValidState = !data?.passwordOld || !data?.passwordNew || !data?.passwordNewConfirm;
    if (showOtp) {
      return isInValidState || !data?.otp;
    }
    return isInValidState;
  }, [data, showOtp]);

  const sendOtpAsync = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData() && countDown == 0) {
      let dataRequest = {
        oldPassword: data['passwordOld'],
        newPassword: data['passwordNew'],
      };
      await requestSendOTP(
        dataRequest,
        setLoading,
        (res: any) => {
          setShowOtp(true);
          requestCountDown(COUNTDOWN_TIME);
          setCounterSendOtp((el) => el + 1);
          setData((prev: any) => {
            prev['token'] = res.token;
            return { ...prev };
          })
        },
        () => {
        },
      )
    }
  };

  const onUpdatePassword = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData()) {
      let dataRequest = {
        oldPassword: data['passwordOld'],
        newPassword: data['passwordNew'],
        token: data['token'],
        secret: data['otp'],
      };
      await requestChangePassword(
        dataRequest,
        setLoading,
        () => {
          setData({});
          setShowOtp(false);
          setValidate({});
          setSubmittedTime(null);
          setCounterSendOtp(0);
          requestCountDown(0);
        },
        () => {
        },
      )
    }
  };
  return (
    <div className="bg-white rounded-lg p-2 md:p-5">
      <div className="text-primary text-20-28 md:text-24-32 font-inter-700 pb-3 md:pb-5 border-b">
        {t('IDS_CHANGE_PASSWORD')}
      </div>
      <div className="pt-3 md:pt-5 flex flex-col gap-3 md:gap-5">
        <div>
          <InputPassword
            label={t('IDS_CURRENT_PASSWORD')}
            placeholder={t('IDS_MIN_6_CHARACTERS')}
            attribute={"passwordOld"}
            dataAttribute={data["passwordOld"]}
            setData={setData}
            data={data}
            isRequired={true}
            validate={validate}
            setValidate={setValidate}
            hiddenMsgError={true}
            submittedTime={submittedTime}
            rules={[{ pattern: /.{6,}/, message: t('IDS_PASSWORD_ENTER_MIN_6_CHARACTERS') },]}
          />
          <div className="flex flex-col md:flex-row gap-5 mt-1">
            <div className={"label w-[180px] hidden md:inline-block"}></div>
            <CustomLink
              label={`${t('IDS_FORGOT_PASSWORD')}?`}
              className={`underline text-14-20 md:text-16-24 cursor-pointer text-primary`}
              onClick={() => router.push("/account/settings/password/forgot")} />
          </div>
        </div>

        <InputPassword
          label={t('IDS_NEW_PASSWORD')}
          placeholder={t('IDS_MIN_6_CHARACTERS')}
          attribute={"passwordNew"}
          dataAttribute={data["passwordNew"]}
          setData={setData}
          data={data}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          hiddenMsgError={true}
          submittedTime={submittedTime}
          rules={[{ pattern: /.{6,}/, message: t('IDS_PASSWORD_ENTER_MIN_6_CHARACTERS') },]}
        />
        <InputPassword
          label={t('IDS_CONFIRM_PASSWORD')}
          placeholder={t('IDS_MIN_6_CHARACTERS')}
          attribute={"passwordNewConfirm"}
          dataAttribute={data["passwordNewConfirm"]}
          setData={setData}
          data={data}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          hiddenMsgError={true}
          submittedTime={submittedTime}
          rules={[{ pattern: /.{6,}/, message: t('IDS_PASSWORD_ENTER_MIN_6_CHARACTERS') },]}
        />
        {
          showOtp && (
            <div>
              <InputText
                label={t('IDS_OTP')}
                placeholder={t('IDS_PLEASE_ENTER_OTP')}
                attribute={"otp"}
                dataAttribute={data["otp"]}
                setData={setData}
                data={data}
                isRequired={false}
                validate={validate}
                setValidate={setValidate}
                hiddenMsgError={true}
                submittedTime={submittedTime}
              />
              <ResendOtp countDown={countDown} counterSendOtp={counterSendOtp} handleResendOtp={sendOtpAsync} />
            </div>
          )
        }
        <div className="flex md:gap-5">
          <div className="label w-1/2 md:w-[180px] inline-block"></div>
          <div className="flex w-1/2 md:gap-1">
            {
              showOtp ?
                <ButtonCommon
                  title={t('IDS_SAVE_CHANGES')}
                  size={"l"}
                  onClick={onUpdatePassword}
                  disabled={loading || disableButton}
                  bgOnHover={(loading || disableButton) ? "#B0B0B0" : "#FD7D9E"}
                  buttonType={(loading || disableButton) ? "gray" : "secondary"}
                />
                :
                <ButtonCommon
                  title={t('IDS_SEND_OTP')}
                  size={"l"}
                  onClick={sendOtpAsync}
                  disabled={loading || disableButton}
                  bgOnHover={(loading || disableButton) ? "#B0B0B0" : "#FD7D9E"}
                  buttonType={(loading || disableButton) ? "gray" : "secondary"}
                />
            }
          </div>
        </div>
      </div>
    </div>

  );

};

export default EditPassword;
