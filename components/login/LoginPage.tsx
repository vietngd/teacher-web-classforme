import React, { useState } from "react";
import SignUpBackgroundImg from "@mfc/assests/images/sign-up/background.png";
import BasicInput from "../common/BasicInput";
import BasicButton from "../common/BasicButton";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import Image from "next/image";
import logo_header from "@mfc/assests/images/logo_header.svg";
import ZaloImg from "@mfc/assests/images/landing-page/zalo.svg";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useRouter } from "next/router";
import {
  CLIENT_ID,
  DOMAIN_URL,
  TEACHER_REFRESH_TOKEN,
  TEACHER_TOKEN,
} from "@mfc/helpers/constants/constants";
import { getProfile, login } from "@mfc/helpers/api/account";
import { setCookie } from "cookies-next";
import Link from "next/link";
import { useTranslations } from "next-intl";

const LoginPage = () => {
  const t = useTranslations();

  const router = useRouter();
  const dispatch = useAppDispatch();
  const [errorMsg, setErrorMsg] = useState("");
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [rememberPassword, setRememberPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const onChangeUserName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value.trim());
  };

  const onChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value.trim());
  };
  const fetchProfile = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error) { }
  };
  const handleLogin = async () => {
    // handle login api
    try {
      setLoading(true);
      const res: any = await login({
        clientId: CLIENT_ID,
        userType: "TEACHER",
        grantType: "password",
        username: userName,
        password,
      });
      const data: any = res?.data?.data;
      if (data) {
        setCookie(TEACHER_TOKEN, data?.accessToken, { domain: DOMAIN_URL });
        setCookie(TEACHER_REFRESH_TOKEN, data?.refreshToken, {
          domain: DOMAIN_URL,
        });
        fetchProfile();
        dispatch(
          setToast({
            message: `${t("IDS_LOGIN_SUCCESS")}!`,
            type: "success",
            show: true,
          })
        );
        router.push({ pathname: "/" });
      }
    } catch (error: any) {
      setErrorMsg(error?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-no-repeat bg-center flex justify-end"
      style={{ backgroundImage: `url(${SignUpBackgroundImg.src})` }}
    >
      <div className="bg-white px-6 lg:px-[38px] w-full md:w-1/2 h-[100svh] overflow-auto">
        <div className="max-w-[550px] flex flex-col justify-center lg:my-[82px] my-4 mx-auto">
          <div className="sm:w-full flex items-center justify-center mx-auto mb-8 w-1/2 min-h-[130px]">
            <Image
              src={logo_header.src}
              alt=""
              width={220} height={130}
              className="items-center cursor-pointer"
              onClick={() => window.location.href = "https://classforme.edu.vn/"}
            />
          </div>
          <div className="flex flex-col gap-1 items-center justify-center mb-7">
            <p className="text-32-40 text-[#46557F] font-inter-500">
              {t("IDS_WELCOME_BACK")}
            </p>
            <p className="text-40-48 text-[#46557F] font-inter-800">
              {t("IDS_LOGIN")}
            </p>
          </div>
          {errorMsg && <p className="text-14-18 text-red-600">{errorMsg}!</p>}
          <BasicInput
            // label={"Tài khoản"}
            label=""
            placeholder={t("IDS_ENTER_PHONE_USERNAME")}
            value={userName}
            size={48}
            onChange={onChangeUserName}
            // onBlur={onBlurEmail}
            onKeyDown={(e: any) => {
              if (e.key === "Enter" && !isEmpty(userName) && !isEmpty(password))
                handleLogin();
            }}
            maxLength={50}
            style={{
              boxShadow: "4px 4px 12px rgba(0, 0, 0, 0.1)",
              background: "#FAFAFA",
              borderRadius: "16px",
              border: "none",
            }}
          />
          <div className="mt-6 mb-[40px]">
            <BasicInput
              // label={"Mật khẩu"}
              label=""
              placeholder={t("IDS_ENTER_PASSWORD_PLACEHOLDER")}
              type="password"
              value={password}
              size={48}
              showIconPassword
              onChange={onChangePassword}
              onKeyDown={(e: any) => {
                if (
                  e.key === "Enter" &&
                  !isEmpty(userName) &&
                  !isEmpty(password)
                )
                  handleLogin();
              }}
              maxLength={50}
              style={{
                boxShadow: "4px 4px 12px rgba(0, 0, 0, 0.1)",
                background: "#FAFAFA",
                borderRadius: "16px",
                border: "none",
              }}
            />
          </div>
          <BasicButton
            variant={"outlined"}
            size={"xl"}
            color={"white"}
            onClick={handleLogin}
            loading={loading}
            disabled={loading || isEmpty(userName) || isEmpty(password)}
            classes={
              "w-full flex justify-center bg-primary border-none rounded-[100px]"
            }
          >
            {t("IDS_LOGIN")}
          </BasicButton>
          <div className="w-full flex justify-center items-center pt-6 pb-3">
            <Link
              href="/"
              className="text-[#46557F] text-22-28 font-inter-600 underline text-center"
            >
              {t("IDS_FORGOT_PASSWORD")}
            </Link>
          </div>
          {/* <div className="h-[60px] mb-9 flex items-center justify-center">
            <div className="w-auto h-[60px] flex items-center justify-center gap-3 px-4 shadow-[2px_4px_8px_rgba(0,0,0,0.15)] rounded-[8px] bg-[rgba(255,255,255,0.5)]">
              <Image width={32} height={32} src={ZaloImg.src} alt="Zalo" />
              <span className="tracking-[0.2px] text-[#46557F] text-22-28 font-inter-600 whitespace-nowrap">
                {t("IDS_LOGIN_WITH_ZALO")}
              </span>
            </div>
          </div> */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="w-1/2 h-[1px] bg-[#46557F]" />
            <span className="text-[#46557F] text-22-28 font-inter-600 whitespace-nowrap">
              {t("IDS_NO_ACCOUNT")}
            </span>
            <div className="w-1/2 h-[1px] bg-[#46557F]" />
          </div>
          {/* <div
            className="w-full h-[80px] flex items-center justify-center shadow-[4px_4px_12px_rgba(0,0,0,0.1)] rounded-[100px] bg-[rgba(255,255,255,0.5)] cursor-pointer"
            onClick={() => {
              router.push({ pathname: "/register" });
            }}
          >
            <span className="text-[#00C49E] tracking-[0.2px] text-24-32 font-inter-700">
              {t("IDS_CREATE_ACCOUNT")}
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
