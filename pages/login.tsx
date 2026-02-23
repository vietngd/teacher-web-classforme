import logo_header from "@mfc/assests/images/logo_header.svg";
import LoadingButton from "@mui/lab/LoadingButton";
import clsx from "clsx";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { initiateOAuth2Auth } from "../helpers/utils/oauth2";
import login_banner from "@mfc/assests/images/login/bg-login-v2.png";
import MaxContent from "@mfc/components/common/MaxContent";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { error } = router.query;

  const handleOAuth2Login = async (register: boolean = false) => {
    setLoading(true);
    try {
      // Khởi tạo quá trình OAuth2
      const redirectUrl = await initiateOAuth2Auth(
        `${window.location.origin}/oauth2/callback`,
        register
      );
      // Chuyển hướng người dùng đến trang đăng nhập OAuth2
      window.location.href = redirectUrl;
    } catch (err) {
      console.error("Lỗi khi khởi tạo đăng nhập OAuth2:", err);
      setLoading(false);
    }
  };

  return (
    <div className={clsx(`min-h-screen relative overflow-hidden`)}>
      <Head>
        <title>Đăng nhập - ClassForMe</title>
      </Head>
      <MaxContent zIndex={10}>
        <div className="w-full flex flex-col md:flex-row pt-[60px] md:pt-[110px] gap-5 md:gap-9">
          <div className="w-full md:w-1/2 max-w-[500px]">
            <div className="w-full">
              <Image
                src={logo_header}
                alt="logo"
                className="w-[130px] h-[94px]"
              />
            </div>
            <div className="flex flex-col pt-[60px] md:pt-[120px]">
              <h2 className="text-24-32 max-w-[300px] md:max-w-none md:text-40-56 text-[#31568B] tracking-[-.2px] font-inter-700">
                Đăng nhập vào tài khoản của bạn
              </h2>
              {error && (
                <p className="text-14-20 text-red-700 mb-5 md:mb-9">
                  {typeof error === "string"
                    ? error
                    : "Đã xảy ra lỗi khi đăng nhập"}
                </p>
              )}
              <div className="flex items-center pt-9 gap-4 md:gap-5">
                <LoadingButton
                  onClick={() => handleOAuth2Login(false)}
                  loading={loading}
                  variant="contained"
                  color="primary"
                  className="h-10 md:h-[52px] !rounded-[16px] px-4  !shadow-none md:px-6 py-3 !bg-primary-p1"
                >
                  <span className="text-white text-16-24 md:text-20-28 font-inter-600">
                    Đăng nhập
                  </span>
                </LoadingButton>
                <LoadingButton
                  onClick={() => handleOAuth2Login(true)}
                  loading={loading}
                  variant="outlined"
                  color="primary"
                  className="h-10 md:h-[52px] !rounded-[16px] px-4 md:px-6 py-3 border !border-primary-p1 "
                >
                  <span className="text-primary-p1 text-16-24 md:text-20-28 font-inter-600">
                    Đăng ký
                  </span>
                </LoadingButton>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </MaxContent>
      <div className="absolute z-0 top-1/2 md:left-2/3 h-screen w-max md:-translate-x-1/2 md:-translate-y-1/2">
        <Image
          src={login_banner}
          alt="login banner"
          className="h-screen md:object-cover w-max"
          priority
        />
      </div>
      <div className="hidden md:block absolute top-[20%] left-2/3  w-max -translate-x-1/2 -translate-y-1/2">
        <div className="text-[#1C6EF3] text-26-40 max-w-[576px] text-center font-inter-500">
          Nền tảng dạy và học kỹ thuật số giúp kết nối mọi người, chia sẻ kiến
          thức.
        </div>
      </div>
    </div>
  );
}
