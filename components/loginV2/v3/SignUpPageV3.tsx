import SuccessImg from "@mfc/assests/images/bird-ok.png";
import logo_header from "@mfc/assests/images/logo_header.svg";
import icArrowLeft from "@mfc/assests/images/sign-up/ArrowLeft.png";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import BasicInput from "@mfc/components/common/v3/BasicInput";

import {
  getProfile,
  loginV2,
  registerByPhone,
  resendOtp,
  submitRegistration,
  validateOTP,
} from "@mfc/helpers/api/account";
import {
  CLIENT_ID,
  REGEX_PHONE,
  TEACHER_REFRESH_TOKEN,
  TEACHER_TOKEN,
  formatTime,
} from "@mfc/helpers/constants/constants";
import { isEmpty, saveCookie } from "@mfc/helpers/utils/common";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export interface DataRegisterProps {
  name?: string;
  phone?: string;
  password?: string;
  passwordCheck?: string;
  referenceCode?: string;
}

let timerId: any = null;
const SignUpPageV3 = () => {
  const t = useTranslations();
  const [items, setItems] = useState<DataRegisterProps>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);
  const dispatch = useDispatch();
  const [userData, setUserData] = useState<any>();
  const [countDown, setCountDown] = useState<number>(0);
  const [otpErrCount, setOtpErrCount] = useState<number>(0);
  const [otp, setOtp] = useState<string>("");
  const router = useRouter();
  const { from } = router.query;

  const fetchProfile = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error) { }
  };

  const register = async () => {
    const params = { ...items };
    if (isEmpty(params?.referenceCode) || params?.referenceCode == "") {
      delete params.referenceCode;
    }
    try {
      setLoading(true);
      const res: any = await registerByPhone(params);
      const data = res?.data?.data;
      if (data) {
        setUserData(data);
        setStep((el) => el + 1);
        setCountDown(30);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
          type: "error",
          show: true,
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countDown === 0) {
      try {
        setLoading(true);
        await resendOtp({
          ownerId: userData?.ownerId,
          token: userData?.token,
          featureType: userData?.featureType,
        });
        setCountDown(30);
      } catch (error: any) {
        dispatch(
          setToast({
            message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
            type: "error",
            show: true,
          })
        );
      } finally {
        setLoading(false);
      }
    }
  };

  const submitOtp = async () => {
    try {
      setLoading(true);

      const data = await validateOTP({
        secret: otp,
        token: userData?.token,
      });
      setStep((el) => el + 1);
      setOtpErrCount(0);
    } catch (error: any) {
      setOtpErrCount(otpErrCount + 1);
      if (otpErrCount >= 4) {
        setOtp("");
      } else
        dispatch(
          setToast({
            message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
            type: "error",
            show: true,
          })
        );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    // handle login api
    try {
      setLoading(true);
      const res: any = await loginV2({
        clientId: CLIENT_ID,
        grantType: "password",
        username: items?.phone,
        password: items?.password,
      });
      const data: any = res?.data?.data;
      if (data) {
        saveCookie(TEACHER_TOKEN, data?.accessToken, true);
        saveCookie(TEACHER_REFRESH_TOKEN, data?.refreshToken, true);
        fetchProfile();
      }
    } catch (error: any) {
      router.push({ pathname: "/sign-in" });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    try {
      setLoading(true);
      const data = await submitRegistration({
        secret: otp,
        token: userData?.token,
        ownerId: userData?.ownerId,
        password: items?.password,
      });
      setStep((el) => el + 1);
      handleLogin();
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t("IDS_REVIEW_FEEDBACK"),
          type: "error",
          show: true,
        })
      );
    } finally {
      setLoading(false);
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
    }
  }, [countDown]);

  useEffect(() => {
    setCountDown(0);
  }, []);

  return (
    <div className="bg-gradient-login w-full h-screen  flex">
      <div
        className={clsx(
          "w-full h-auto flex py-[32px]",
          "bg-no-repeat bg-center bg-cover",
          "bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_mobile_1.svg')]",
          "md:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]",
          "lg:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]"
        )}
      >
        <div
          style={{
            boxShadow: "5px 12px 16px 0px #00000036",
          }}
          className="w-[calc(100%_-_32px)] h-auto justify-center items-center m-auto md:w-[490px] rounded-[30px] sm:shadow-v3 bg-white py-5 px-6 sm:p-8 flex flex-col gap-5 sm:gap-5"
        >
          <div className="cursor-pointer mr-auto">
            {step !== 4 && (
              <Image
                alt="back"
                src={icArrowLeft.src}
                width={24}
                height={24}
                onClick={() => {
                  if (1 < step && step < 4) {
                    setStep((el) => el - 1);
                  } else {
                    if (from) router.push(from as string);
                    else router.push({ pathname: "/sign-in" });
                  }
                }}
              />
            )}
          </div>
          {/* <div className="relative w-full items-center text-center">
            <Image
              alt="logo"
              loading="lazy"
              src={logo_header.src}
              width={92}
              height={60}
              className="h-[60px] w-[92px] min-w-[92px] items-center cursor-pointer"
              onClick={() => window.location.href = "https://classforme.edu.vn/"}
            />
          </div> */}
          {step == 1 && (
            <div className="flex flex-col gap-6 sm:gap-4 items-center px-2 lg:px-0">
              <div className="gap-2 py-2">
                <div className="text-16-24 sm:text-24-36 font-inter-700 text-primary text-center">
                  {t("IDS_CREATE_TEACHING_ACCOUNT")}
                </div>
                <div className="text-14-20 lg:text-16-24 font-inter-500 text-center">
                  {t("IDS_CREATE_TEACHING_ACCOUNT_DESCRIPTION")}
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:gap-4 w-full ">
                <BasicInput
                  label={t("IDS_FULL_NAME")}
                  isRequired={true}
                  placeholder={t("IDS_FULL_NAME")}
                  value={items?.name}
                  size={48}
                  onChange={(event) => {
                    setItems((el: any) => ({
                      ...el,
                      name: event.target.value,
                    }));
                  }}
                  autoFocus={true}
                  maxLength={100}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
                />

                <BasicInput
                  label={t("IDS_PHONE_NUMBER")}
                  isRequired={true}
                  placeholder={t("IDS_PHONE_NUMBER")}
                  value={items.phone}
                  size={48}
                  onChange={(event) => {
                    let { value } = event.target;
                    value = value.replace(/\D/g, ""); // Loại bỏ tất cả các ký tự không phải số
                    setItems((el: any) => ({
                      ...el,
                      phone: value,
                    }));
                  }}
                  onKeyDown={(e: any) => {
                    if (
                      e.key === "Enter" &&
                      !isEmpty(items?.name) &&
                      !isEmpty(items?.phone)
                    )
                      register();
                  }}
                  maxLength={10}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2 w-full "
                  autoFocus={false}
                />
                <BasicInput
                  autoFocus={false}
                  label={t("IDS_REFERRAL_CODE")}
                  placeholder={t("IDS_ENTER_REFERRAL_CODE_FOR_GIVE")}
                  value={items.referenceCode}
                  size={48}
                  onChange={(event) => {
                    //   setErrorMsg("");
                    setItems((el: any) => ({
                      ...el,
                      referenceCode: event.target.value.trim(),
                    }));
                  }}
                  // onBlur={onBlurEmail}
                  onKeyDown={(e: any) => {
                    if (
                      e.key === "Enter" &&
                      !isEmpty(items?.name) &&
                      !isEmpty(items?.phone)
                    )
                      register();
                  }}
                  maxLength={50}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
                />
              </div>
              <div className="font-inter-400 text-12-18 sm:text-14-20 text-center max-w-[386px]">
                {t("IDS_CLICK_REGISTER_AGREE")}{" "}
                <Link
                  href={"/terms-of-use"}
                  target="_blank"
                  passHref
                  className="text-[#252EAE]"
                >
                  {t("IDS_TERMS_OF_SERVICE")}
                </Link>{" "}
                {t("IDS_AND")}&nbsp;
                <Link
                  href={"/privacy-policy"}
                  target="_blank"
                  passHref
                  className="text-[#252EAE]"
                >
                  {t("IDS_PRIVACY_POLICY")}
                </Link>{" "}
                {t("IDS_OUR")}
              </div>
              <BasicButton
                variant={"contained"}
                size={"xl"}
                color={"primary"}
                onClick={register}
                loading={loading}
                disabled={
                  loading ||
                  isEmpty(items?.name?.trim()) ||
                  isEmpty(items?.phone) ||
                  !REGEX_PHONE.test(items.phone as string)
                }
                classes="w-full !h-[35px] sm:!h-[48px] flex justify-center items-center !text-14-20 sm:!text-16-24"
              >
                {t("IDS_REGISTER")}
              </BasicButton>
            </div>
          )}
          {step == 2 && (
            <div className="flex flex-col gap-5 sm:gap-4 items-center px-2 lg:px-0">
              <div className="pb-3">
                <div className="text-16-24 sm:text-24-32 font-inter-700 text-primary text-center">
                  {t("IDS_VERIFY_OTP")}
                </div>
                <div className="text-12-18 sm:text-14-20 font-inter-400 text-center">
                  {t("IDS_ENTER_OTP_SENT")}
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:gap-4">
                <BasicInput
                  label={t("IDS_OTP")}
                  autoFocus
                  placeholder={t("IDS_PLEASE_ENTER_OTP")}
                  value={otp}
                  disabled={otpErrCount > 4}
                  size={48}
                  onChange={(event) => {
                    let { value } = event.target;
                    value = value.replace(/\D/g, ""); // Loại bỏ tất cả các ký tự không phải số
                    setOtp(value);
                  }}
                  onKeyDown={(e: any) => {
                    if (e.key === "Enter" && !isEmpty(otp)) submitOtp();
                  }}
                  maxLength={6}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
                />
              </div>
              {otpErrCount < 5 && (
                <div className="font-inter-400 text-14-20 text-center max-w-[386px] py-1">
                  <div className="text-14-20 sm:text-16-24 font-inter-500 text-primary">
                    {t("IDS_NO_OTP_RECEIVED")}
                  </div>
                  {countDown > 0 ? (
                    <div className="text-14-20 font-inter-500 text-primary">
                      {t("IDS_REQUEST_NEW_OTP_AFTER")}
                      <span className="text-14-20 font-inter-700 text-primary">
                        {formatTime(countDown)}
                      </span>
                    </div>
                  ) : (
                    <div
                      className="text-16-24 sm:text-20-28 font-inter-700 text-primary cursor-pointer"
                      onClick={handleResendOtp}
                    >
                      {t("IDS_RESEND")}
                    </div>
                  )}
                </div>
              )}
              <BasicButton
                variant={"contained"}
                size={"xl"}
                color={"primary"}
                onClick={submitOtp}
                loading={loading}
                disabled={loading || isEmpty(otp) || otp?.length < 6}
                classes="w-full !h-[35px] sm:!h-[48px] flex justify-center items-center !text-14-20 sm:!text-16-24"
              >
                {t("IDS_CONTINUE")}
              </BasicButton>
            </div>
          )}
          {step == 3 && (
            <div className="flex flex-col gap-5 sm:gap-4 items-center px-2 lg:px-0">
              <div className="pb-3">
                <div className="text-16-24 sm:text-24-36 font-inter-700 text-primary text-center">
                  {t("IDS_CREATE_PASSWORD")}
                </div>
                <div className="text-14-20 font-inter-400 text-center">
                  {t("IDS_USE_PASSWORD_FOR_LOGIN")}
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:gap-4">
                <BasicInput
                  label={t("IDS_PASSWORD")}
                  placeholder={t("IDS_ENTER_PASSWORD_PLACEHOLDER")}
                  value={items.password}
                  type="password"
                  autoFocus
                  showIconPassword
                  size={48}
                  onChange={(event) => {
                    //   setErrorMsg("");
                    setItems((el: any) => ({
                      ...el,
                      password: event.target.value.trim(),
                    }));
                  }}
                  // onBlur={onBlurEmail}
                  maxLength={50}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
                />
                <BasicInput
                  label={t("IDS_PASSWORD")}
                  placeholder={t("IDS_ENTER_PASSWORD_PLACEHOLDER")}
                  value={items.passwordCheck}
                  type="password"
                  showIconPassword
                  size={48}
                  onChange={(event) => {
                    //   setErrorMsg("");
                    setItems((el: any) => ({
                      ...el,
                      passwordCheck: event.target.value.trim(),
                    }));
                  }}
                  autoFocus={false}
                  // onBlur={onBlurEmail}
                  onKeyDown={(e: any) => {
                    if (e.key === "Enter" && !isEmpty(items?.password))
                      handleSignUp();
                  }}
                  maxLength={50}
                  classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
                />
              </div>
              <BasicButton
                variant={"contained"}
                size={"xl"}
                color={"primary"}
                onClick={handleSignUp}
                loading={loading}
                disabled={
                  loading ||
                  isEmpty(items?.password) ||
                  isEmpty(items?.passwordCheck) ||
                  items?.password != items?.passwordCheck
                }
                classes="w-full !h-[35px] sm:!h-[48px] flex justify-center items-center mt-1 !text-14-20 sm:!text-16-24"
              >
                {t("IDS_COMPLETE")}
              </BasicButton>
            </div>
          )}
          {step == 4 && (
            <div className="flex flex-col sm:gap-4 items-center lg:px-0">
              <div className="text-16-24 sm:text-24-36 font-inter-700 text-primary text-center">
                {t("IDS_REGISTRATION_SUCCESSFUL")}
              </div>
              <Image
                alt="logo"
                loading="lazy"
                src={SuccessImg}
                width={104}
                height={119}
                className="my-[32px] items-center sm:w-[167px] sm:h-[192px]"
              />
              <BasicButton
                variant={"contained"}
                size={"xl"}
                color={"primary"}
                onClick={() => {
                  router.push("/");
                }}
                loading={loading}
                classes="w-full !h-[35px] sm:!h-[48px] flex justify-center items-center !text-14-20 sm:!text-16-24"
              >
                {t("IDS_BACK_TO_HOMEPAGE")}
              </BasicButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUpPageV3;
