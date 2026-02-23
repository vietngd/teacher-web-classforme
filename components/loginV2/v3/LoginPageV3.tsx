import BasicButton from "@mfc/components/common/v3/BasicButton";
import BasicInput from "@mfc/components/common/v3/BasicInput";
import {
  getProfile,
  login,
  loginV2,
  loginZalo,
} from "@mfc/helpers/api/account";
import {
  CLIENT_ID,
  ZALO_TOKEN,
  some,
  TEACHER_TOKEN,
  TEACHER_REFRESH_TOKEN,
} from "@mfc/helpers/constants/constants";
import { isEmpty, saveCookie } from "@mfc/helpers/utils/common";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { getCookie } from "cookies-next";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import ZaloLogin from "../ZaloLogin";
import Link from "next/link";
import clsx from "clsx";
import GoogleTypeLogin from "../GoogleTypeLogin";
import logo_header from "@mfc/assests/images/logo_header.svg";
import { useTranslations } from "next-intl";

const LoginPageV3 = () => {
  const [items, setItems] = useState<some>({});
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { code, state, from } = router.query;
  const t = useTranslations();

  const handleLoginSuccess = async (data: any) => {
    saveCookie(TEACHER_TOKEN, data?.accessToken, true);
    saveCookie(TEACHER_REFRESH_TOKEN, data?.refreshToken, true);
    dispatch(
      setToast({
        message: `${t("IDS_LOGIN_SUCCESS")}!`,
        type: "success",
        show: true,
      })
    );
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
        localStorage.setItem("USER_ID", JSON.stringify(res?.data?.data?.id));
      }
    } catch (error) {
    } finally {
      if (from) router.push(from as string);
      else router.push({ pathname: "/" });
    }
  };
  const handleLogin = async () => {
    // handle login api
    try {
      setLoading(true);
      const res: any = await loginV2({
        clientId: CLIENT_ID,
        grantType: "password",
        username: items?.userName,
        password: items?.password,
      });
      const { data }: any = res?.data;
      if (data) handleLoginSuccess(data);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLoginZalo = async (code: any) => {
    try {
      setLoading(true);
      const res: any = await loginZalo({
        clientId: CLIENT_ID,
        type: "ZALO",
        context: {
          authorizationCode: code,
          appId: ZALO_TOKEN,
          grantType: "authorization_code",
        },
      });
      const data: any = res?.data?.data;
      if (data) handleLoginSuccess(data);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
        })
      );
      router.push("/sign-in");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (code && state) {
      const stateLocal = getCookie("stateZalo");
      if (stateLocal == state) {
        handleLoginZalo(code);
      }
    }
  }, [code, state]);

  return (
    <div className="bg-gradient-login w-full h-screen flex">
      <div
        className={clsx(
          "w-full flex py-[32px]",
          "bg-no-repeat bg-center bg-cover",
          "bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_mobile_1.svg')]",
          "md:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]",
          "lg:bg-[url('https://storage.googleapis.com/mfc-public/v3-images/bg_login_pc.png')]"
        )}
      >
        <div
          className="justify-center w-[calc(100%_-_32px)] m-auto items-center md:w-[490px] rounded-[30px] sm:shadow-v3 bg-white py-5 px-6 sm:p-8 flex flex-col gap-5 sm:gap-6"
          style={{
            boxShadow: "5px 12px 16px 0px #00000036",
          }}
        >
          {/* <Image
            alt="logo"
            loading="lazy"
            src={logo_header.src}
            width={92}
            height={60}
            className="h-[60px] w-[92px] min-w-[92px] items-center cursor-pointer"
            onClick={() => window.location.href = "https://classforme.edu.vn/"}
          /> */}
          <div className="pb-3 sm:pb-4">
            <div className="text-16-24 sm:text-20-28 font-inter-700 text-primary text-center">
              {t("IDS_CREATE_TEACHING_ACCOUNT")}
            </div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 text-center max-w-[435px]">
              {t("IDS_CREATE_TEACHING_ACCOUNT_DESCRIPTION")}
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:gap-4 w-full">
            <BasicInput
              label={t("IDS_PHONE_NUMBER")}
              placeholder={t("IDS_ENTER_PHONE_NUMBER")}
              value={items?.userName}
              size={48}
              onChange={(event) => {
                //   setErrorMsg("");
                setItems((el: any) => ({
                  ...el,
                  userName: event.target.value.trim(),
                }));
              }}
              // onBlur={onBlurEmail}
              onKeyDown={(e: any) => {
                if (
                  e.key === "Enter" &&
                  !isEmpty(items?.userName) &&
                  !isEmpty(items?.password)
                )
                  handleLogin();
              }}
              autoFocus
              maxLength={50}
              classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
            />
            <BasicInput
              label={t("IDS_PASSWORD")}
              placeholder={t("IDS_ENTER_PASSWORD_PLACEHOLDER")}
              value={items.password}
              type="password"
              showIconPassword
              size={48}
              autoFocus={false}
              onChange={(event) => {
                //   setErrorMsg("");
                setItems((el: any) => ({
                  ...el,
                  password: event.target.value.trim(),
                }));
              }}
              // onBlur={onBlurEmail}
              onKeyDown={(e: any) => {
                if (
                  e.key === "Enter" &&
                  !isEmpty(items?.userName) &&
                  !isEmpty(items?.password)
                )
                  handleLogin();
              }}
              maxLength={50}
              classes="border-[#C2D7FF] bg-[#ECF3FF] rounded-lg placeholder:!text-12-18 sm:placeholder:!text-14-20 border-2"
            />
            <div className="flex justify-between text-14-20 lg:text-16-24 font-inter-500 text-primary">
              <div
                className="cursor-pointer"
                onClick={() => {
                  router.push({ pathname: "/forgot-password" });
                }}
              >
                {t("IDS_FORGOT_PASSWORD")}?
              </div>
              <div
                className="cursor-pointer"
                onClick={() => {
                  router.push("/register");
                }}
              >
                {t("IDS_CREATE_ACCOUNT")}
              </div>
            </div>
          </div>
          <div className="flex-col gap-4 w-full flex justify-center items-center">
            {/* <div className="flex items-center">
              <Checkbox
                checked={false}
                size="small"
                style={{
                  color: "#9CBAFF",
                }}
              />
              <span className="font-inter-400 text-14-20">
                Lưu thông tin đăng nhập
              </span>
            </div> */}
            <BasicButton
              variant={"contained"}
              size={"xl"}
              color={"primary"}
              onClick={handleLogin}
              loading={loading}
              disabled={
                loading || isEmpty(items?.userName) || isEmpty(items?.password)
              }
              classes="w-full !h-[35px] sm:!h-[48px] !text-14-20 sm:!text-16-24"
            >
              {t("IDS_LOGIN")}
            </BasicButton>
            <div className="hidden lg:flex flex-col gap-4 w-full justify-center items-center">
              <div className="font-inter-400 text-14-20 lg:text-16-24 items-center">
                <div className="px-3">{t("IDS_OR")}</div>
              </div>
              <div className="w-full">
                <ZaloLogin title={t("IDS_LOGIN_WITH_ZALO")} />
              </div>
              <div className="w-full">
                <GoogleTypeLogin
                  handleLoginSuccess={handleLoginSuccess}
                  title={t("IDS_LOGIN_WITH_GOOGLE")}
                />
              </div>
            </div>
            <div className="font-inter-400 text-12-18 sm:text-14-20 text-center max-w-[386px]">
              {t("IDS_CLICK_LOGIN_AGREE")}{" "}
              <Link
                href={"/terms-of-use"}
                target="_blank"
                passHref
                className="text-primary"
              >
                {t("IDS_TERMS_OF_SERVICE")}
              </Link>{" "}
              {t("IDS_AND")}{" "}
              <Link
                href={"/privacy-policy"}
                target="_blank"
                passHref
                className="text-primary"
              >
                {t("IDS_PRIVACY_POLICY")}
              </Link>{" "}
              {t("IDS_OUR")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPageV3;
