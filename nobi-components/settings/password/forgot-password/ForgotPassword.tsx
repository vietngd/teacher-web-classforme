import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useMemo, useState } from "react";

import RequestOtp from "./RequestOtp";
import OtpAuthen from "./OtpAuthen";
import ConfirmPassword from "./ConfirmPassword";
import { isEmailValid, isPhoneNumberValid } from "@mfc/helpers/utils/validate";
import { useSendOtpForgotPassword } from "@mfc/nobi-hooks/account/useForgotPassword";
import { useRouter } from "next/router";
import { useCountDown } from "@mfc/nobi-hooks/account/useCountDown";
import { COUNTDOWN_TIME } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

const ForgotPassword = () => {
  const t = useTranslations()
  const dispatch = useAppDispatch();
  const [requestSendOtp] = useSendOtpForgotPassword();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [screen, setScreen] = useState<string>("request");
  const { countDown, requestCountDown } = useCountDown();
  const [counterSendOtp, setCounterSendOtp] = useState<number>(0);
  const [data, setData] = useState<any>({});

  const Screen = useMemo(() => {
    switch (screen) {
      case "request":
        return <RequestOtp
          countDown={countDown}
          data={data}
          setData={setData}
          loading={loading}
          setLoading={setLoading}
          sendOtpAsync={(onSuccess: any) => sendOtpAsync(onSuccess)}
          onSuccess={() => {
            setScreen("authen")
          }}
          onCancelForm={() => {
            router.push("/account/settings/password")
          }} />;
      case "authen":
        return <OtpAuthen
          countDown={countDown}
          counterSendOtp={counterSendOtp}
          data={data}
          setData={setData}
          loading={loading}
          setLoading={setLoading}
          sendOtpAsync={(onSuccess: any) => sendOtpAsync(onSuccess)}
          onSuccess={() => {
            setScreen("confirm")
          }}
          onCancelForm={() => {
            setScreen("request");
            setCounterSendOtp(0);
          }}
        />;
      case "confirm":
        return <ConfirmPassword
          data={data}
          setData={setData}
          loading={loading}
          setLoading={setLoading}
          onSuccess={() => {
          }}
          onCancelForm={() => {
            setScreen("authen")
          }} />;
      default:
        return <RequestOtp
          countDown={countDown}
          data={data}
          setData={setData}
          loading={loading}
          setLoading={setLoading}
          sendOtpAsync={(onSuccess: any) => sendOtpAsync(onSuccess)}
          onSuccess={() => {
            setScreen("authen")
          }}
          onCancelForm={() => router.push("/account/settings/password")}
        />;
    }
  }, [screen, countDown, counterSendOtp, data, loading])


  const sendOtpAsync = async (onSuccess: any) => {
    if (isEmailValid(data['phoneOrEmail']) || isPhoneNumberValid(data['phoneOrEmail']) && countDown == 0) {

      let dataRequest: any = isEmailValid(data['phoneOrEmail']) ? {
        email: data['phoneOrEmail']
      }
        : {
          phone: data['phoneOrEmail']
        }
      await requestSendOtp(
        dataRequest,
        setLoading,
        (res: any) => {
          onSuccess(res);
          requestCountDown(COUNTDOWN_TIME);
          setCounterSendOtp((el) => el + 1);
        },
        () => {
        },
      )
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

  return (
    <div className="bg-white rounded-lg p-2 md:p-5">
      {Screen}
    </div>

  );

};

export default ForgotPassword;
