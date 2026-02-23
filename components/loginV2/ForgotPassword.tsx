import IconBack from "@mfc/assests/icons/ic_back_step.svg";
import logo_header from "@mfc/assests/images/logo_header.svg";
import CheckCircleIcon from "@mfc/assests/icons/ic_check_circle_active.svg";
import CloseCircleIcon from "@mfc/assests/icons/ic_close_circle.svg";
import {
  fetSetPassword,
  forgotPassword,
  resendOtp,
  validateOTP,
} from "@mfc/helpers/api/account";
import {
  REGEX_PHONE,
  checkTextValidity,
  formatTime,
} from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import BasicInput from "@mfc/components/common/v3/BasicInput";
import SuccessActionsPage from "./SuccessActionsPage";
import clsx from "clsx";
import { useTranslations } from "next-intl";

const ForgotPassword = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [errorMsg, setErrorMsg] = useState("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [userData, setUserData] = useState<any>();
  const [password, setPassword] = useState<string>("");
  const [passwordCheck, setPasswordCheck] = useState<string>("");
  const [countDown, setCountDown] = useState<number>(5);
  const [isCompletePage, setIsCompletePage] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);
  let timerId: any = null;
  const t = useTranslations();

  const titleName = () => {
    switch (step) {
      case 1:
        return {
          value1: t("IDS_FORGOT_PASSWORD"),
          value2: t("IDS_PROVIDE_REGISTERED_PHONE_NUMBER"),
        };
      case 2:
        return {
          value1: t("IDS_VERIFY_OTP"),
          value2: t("IDS_OTP_SENT_TO_PHONE"),
        };
      case 3:
        return {
          value1: t("IDS_UPDATE_PASSWORD"),
          value2: "",
        };
      default:
        return {
          value1: t("IDS_PASSWORD_UPDATE_SUCCESSFUL"),
          value2: "",
        };
    }
  };

  const onChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value.trim());
  };

  const onChangePasswordCheck = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPasswordCheck(event.target.value.trim());
  };

  const onChangePhoneNumber = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg("");
    let { value } = event.target;
    value = value.replace(/\D/g, ""); // Loại bỏ tất cả các ký tự không phải số
    setPhoneNumber(value);
  };

  const onChangeOTP = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg("");
    let { value } = event.target;
    value = value.replace(/\D/g, ""); // Loại bỏ tất cả các ký tự không phải số
    setOtp(event.target.value.trim());
  };

  const nextStep = () => {
    setErrorMsg("");
    if (step < 3) {
      if (step == 1) {
        if (!REGEX_PHONE.test(phoneNumber)) {
          setErrorMsg(`${t("IDS_INVALID_PHONE_FORMAT")}`);
        } else {
          forgotPass();
        }
      } else {
        setStep((el) => el + 1);
      }
    } else {
      // if (!checkTextValidity(password)) return;
      if (password != passwordCheck) {
        setErrorMsg(`${t("IDS_PASSWORDS_DO_NOT_MATCH")}`);
      } else {
        handleSignUp();
      }
    }
  };

  const backStep = () => {
    clearTimeout(timerId);
    setErrorMsg("");
    if (step > 1) {
      setIsCompletePage(false);
      setStep((el) => el - 1);
    } else {
      router.back();
    }
  };

  const handleSignUp = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await fetSetPassword({
        secret: otp,
        token: userData?.token,
        password: password,
      });
      setIsCompletePage(true);
      setTimeout(() => {
        router.push("/sign-in");
      }, 3000);
    } catch (error: any) {
      setErrorMsg(error?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const submitOtp = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await validateOTP({
        secret: otp,
        token: userData?.token,
      });
      setStep((el) => el + 1);
    } catch (error: any) {
      setErrorMsg(error?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const forgotPass = async () => {
    try {
      setLoading(true);
      const res: any = await forgotPassword({
        phone: phoneNumber,
      });
      const data = res?.data?.data;
      if (data) {
        setUserData(data);
        setStep((el) => el + 1);
      }
      setCountDown(30);
    } catch (error: any) {
      setErrorMsg(error?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const disableSignUp = () => {
    switch (step) {
      case 1:
        return isEmpty(phoneNumber);
      case 2:
        return isEmpty(otp) || otp?.length < 6;
      case 3:
        return (
          isEmpty(password) ||
          isEmpty(passwordCheck) ||
          password?.length < 8 ||
          !checkTextValidity(password)
        );
      default:
        false;
    }
  };
  const handleResendOtp = async () => {
    if (countDown === 0) {
      try {
        setLoading(true);
        setErrorMsg("");
        await resendOtp({
          ownerId: userData?.ownerId,
          token: userData?.token,
          featureType: userData?.featureType,
        });
        setCountDown(30);
      } catch (error: any) {
        setErrorMsg(error?.data?.message);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (countDown > 0) {
      timerId = setTimeout(() => {
        setCountDown((prev) => prev - 1);
      }, 1000);
    } else if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    } else {
      setCountDown(0);
    }
  }, [countDown]);

  useEffect(() => {
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  if (isCompletePage) {
    return (
      <SuccessActionsPage
        title={t("IDS_PASSWORD_UPDATE_SUCCESSFUL")}
        text={t("IDS_PASSWORD_RESET_SUCCESSFUL")}
      />
    );
  }
  const showErrorMessage = () => {
    if (isEmpty(errorMsg)) return null;
    return (
      <p className="text-14-18 text-[#B52C3E] font-inter-400 mt-1">
        {errorMsg}
      </p>
    );
  };
  const renderRulePassword = (isPass: boolean, msg: string) => {
    return (
      <div className={"flex gap-2 items-center"}>
        <Image
          src={isPass ? CheckCircleIcon.src : CloseCircleIcon?.src}
          alt=""
          width={20}
          height={20}
        />
        <span
          className={`text-14-20 font-inter-400 ${isPass ? "text-[#059341]" : "text-[#888]"
            }`}
        >
          {msg}
        </span>
      </div>
    );
  };
  const renderContent = () => {
    return (
      <>
        {step == 1 && (
          <div className="mb-[40px]">
            <BasicInput
              label={t("IDS_PHONE_NUMBER")}
              placeholder={t("IDS_ENTER_PHONE_NUMBER")}
              value={phoneNumber}
              size={60}
              onChange={onChangePhoneNumber}
              // showCheckValid={REGEX_PHONE.test(phoneNumber)}
              onKeyDown={(e: any) => {
                if (e.key === "Enter" && !isEmpty(phoneNumber)) nextStep();
              }}
              autoFocus
              maxLength={50}
              classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:!placeholder:text-14-20 border-2"
            />
            {showErrorMessage()}
          </div>
        )}
        {step == 3 && (
          <div className="mb-[40px]">
            <div className="mb-[40px]">
              <BasicInput
                label={t("IDS_NEW_PASSWORD")}
                placeholder={t("IDS_ENTER_NEW_PASSWORD")}
                type="password"
                value={password}
                autoFocus
                size={48}
                showIconPassword
                onChange={onChangePassword}
                // showCheckValid={checkTextValidity(password)}
                maxLength={50}
                classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:!placeholder:text-14-20 border-2"
              />
            </div>

            <BasicInput
              label={t("IDS_REENTER_PASSWORD")}
              placeholder={t("IDS_REENTER_NEW_PASSWORD")}
              type="password"
              value={passwordCheck}
              autoFocus={false}
              size={48}
              showIconPassword
              onChange={onChangePasswordCheck}
              maxLength={50}
              onKeyDown={(e: any) => {
                if (e.key === "Enter" && !disableSignUp()) nextStep();
              }}
              classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:!placeholder:text-14-20 border-2"
            />
            <div className="mt-4 flex flex-col gap-1">
              {renderRulePassword(
                password?.length > 7,
                t("IDS_MINIMUM_8_CHARACTERS")
              )}
              {renderRulePassword(
                checkTextValidity(password),
                t("IDS_INCLUDE_LETTERS_NUMBERS_SPECIAL_CHARS")
              )}
            </div>
            {showErrorMessage()}
          </div>
        )}
      </>
    );
  };
  const renderOTPContent = () => {
    return (
      <>
        <div className="mb-[40px]">
          <BasicInput
            label={t("IDS_OTP")}
            placeholder={t("IDS_PLEASE_ENTER_OTP")}
            value={otp}
            size={48}
            onChange={onChangeOTP}
            // onBlur={onBlurEmail}
            onKeyDown={(e: any) => {
              if (e.key === "Enter" && !isEmpty(otp)) submitOtp();
            }}
            autoFocus
            maxLength={6}
            classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:!placeholder:text-14-20 border-2"
          />
          {showErrorMessage()}
        </div>
        <div className="flex flex-col gap-1 justify-center mb-10">
          <p className="text-16-24 text-center text-[#252EAE] font-inter-500">
            {t("IDS_NO_OTP_RECEIVED")}
          </p>
          {countDown > 0 ? (
            <p className="text-16-24 text-center text-[#252EAE] font-inter-500">
              {t("IDS_REQUEST_NEW_CODE_AFTER")}&nbsp;
              <span className=" font-inter-600">{formatTime(countDown)}</span>
            </p>
          ) : (
            <p
              className="text-16-24 text-center text-[#252EAE] font-inter-700 cursor-pointer"
              onClick={handleResendOtp}
            >
              {t("IDS_RESEND")}
            </p>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="bg-gradient-login w-full min-h-[calc(100svh_-_56px)] flex">
      <div
        className={clsx(
          "w-full h-full min-h-[calc(100svh)] flex py-[32px]",
          "bg-no-repeat bg-center bg-cover",
          "bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_mobile_1.svg')]",
          "md:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]",
          "lg:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]"
        )}
      >
        <div
          className={clsx(
            "w-[calc(100%_-_32px)] m-auto h-full md:w-[490px] rounded-[30px]",
            "sm:shadow-v3 bg-white py-5 px-6 sm:p-8 flex flex-col"
          )}
        >
          <Image
            src={IconBack.src}
            alt="Quay lại"
            width={24}
            height={24}
            onClick={backStep}
            className="cursor-pointer"
          />
          <div className="max-w-[550px] flex flex-col justify-center">
            <div className="w-full flex items-center justify-center mb-10">
              <Image
                alt="logo"
                loading="lazy"
                src={logo_header.src}
                width={92}
                height={60}
                className="h-[60px] w-[92px] min-w-[92px] items-center cursor-pointer"
                onClick={() => window.location.href = "https://classforme.edu.vn/"}
              />
            </div>
            <div className="flex flex-col gap-2 items-center justify-center mb-10">
              {titleName()?.value1 && (
                <p className="text-24-36 text-center text-[#252EAE] font-inter-700">
                  {titleName()?.value1}
                </p>
              )}
              {titleName()?.value2 && (
                <p className="text-14-20 text-center text-black font-inter-400">
                  {titleName()?.value2}
                </p>
              )}
            </div>
            {step == 2 ? renderOTPContent() : renderContent()}
            <BasicButton
              variant={"contained"}
              size={"xl"}
              color={"primary"}
              onClick={() => {
                if (step == 2) submitOtp();
                else nextStep();
              }}
              loading={loading}
              disabled={loading || disableSignUp()}
              classes="w-full !h-[35px] sm:!h-[48px] !text-14-20 sm:!text-16-24"
            >
              {step === 3 ? t("IDS_UPDATE") : t("IDS_CONTINUE")}
            </BasicButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
