import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import "@mfc/styles/globals.scss";
import { store } from "@mfc/redux/store";
import Head from "next/head";
import BasicToast from "@mfc/components/common/BasicToast";
import { useEffect } from "react";
import { getProfile } from "@mfc/helpers/api/account";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import {
  setLoadingProfileFirst,
  setProfile,
  setToast,
} from "@mfc/redux/slices/common";
import MenuModal from "@mfc/components/landing-page/MenuModal";
import NotFound from "@mfc/components/common/NotFound";
import { useRouter } from "next/router";
import { GoogleOAuthProvider } from "@react-oauth/google";
import {
  StyledEngineProvider,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { getCookie } from "cookies-next";
import {
  DOMAIN_URL,
  FCM_TOKEN,
  TEACHER_TOKEN,
} from "@mfc/helpers/constants/constants";
import { getMessaging, getToken } from "firebase/messaging";
import firebaseApp from "@mfc/firebase.config";
import { saveCookie } from "@mfc/helpers/utils/common";
import { registerNotification } from "@mfc/helpers/api/notification";
import { NextIntlClientProvider } from "next-intl";
import vi from "@mfc/messages/vi.json";
import CompleteTeacherProfileModal from "@mfc/components/user/CompleteTeacherProfileModal";
import { oauth2Logout } from "@mfc/helpers/utils/oauth2";
// import zh from '@mfc/messages/zh.json'
// multi language next-intl: https://next-intl-docs.vercel.app/docs/getting-started/pages-router
// const ChatSDK = dynamic(() => import("@mfc/components/chat-sdk/ChatSDK"), { ssr: false });

const PageContent = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  const token = getCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.common);

  useEffect(() => {
    if ((window as any)?.dataLayer) {
      (window as any)?.dataLayer.push({
        event: "user-data",
        userId: profile?.id || "anonymous",
      });
    }
    if ((window as any)?.dataLayer) {
      (window as any)?.dataLayer.push({
        user_id: profile?.id || "anonymous",
      });
    }
    if ((window as any)?.gtag) {
      (window as any)?.gtag("set", "user_properties", {
        user_id_dimension: profile?.id || "anonymous",
      });
    }
  }, [profile]);

  const fetchProfile = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error: any) {
      oauth2Logout(true);
      dispatch(
        setToast({
          message: error?.data?.message || "Có lỗi xảy ra",
          type: "error",
          show: true,
        })
      );
    } finally {
      dispatch(setLoadingProfileFirst(false));
    }
  };
  const initRegisterNotification = async () => {
    if (typeof navigator !== undefined && window !== undefined) {
      const messaging = getMessaging(firebaseApp);
      try {
        const fcmToken = await getToken(messaging);
        if (fcmToken) {
          saveCookie(FCM_TOKEN, fcmToken);
          registerNotification(fcmToken);
        }
      } catch (error: any) {
        console.error("---getToken firebase error---", error);
      }
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
      // checkSubmissionProfileTeacher();
      // initRegisterNotification()
    } else {
      dispatch(setLoadingProfileFirst(false));
    }
  }, []);

  const inputBorderRadius = 4;
  const theme = createTheme({
    components: {
      MuiDialog: {
        styleOverrides: {
          paperWidthSm: {
            maxWidth: 640,
            margin: 16,
            width: "calc(100% - 32px)",
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: inputBorderRadius,
            "& .MuiOutlinedInput-notchedOutline": {
              border: `1px solid #C2D7FF`,
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                border: `1px solid #C2D7FF`,
              },
            },
          },
        },
      },
    },
    palette: {
      primary: {
        main: "#252EAE", // Màu sắc chính
      },
      secondary: {
        main: "#FBA65D", // Màu sắc phụ
      },
    },

    typography: {
      fontFamily: "Inter Regular",
    },
  });
  return (
    <>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={theme}>
          <div className="max-w-[100vw] h-full">
            <Component {...pageProps} />
          </div>
          <CompleteTeacherProfileModal />
          <BasicToast />
          <MenuModal />
          <NotFound />
        </ThemeProvider>
      </StyledEngineProvider>

      <BasicToast />
      <MenuModal />
      <NotFound />
    </>
  );
};

export default function App(props: AppProps) {
  const PUBLIC_GTM = process.env.NEXT_PUBLIC_GTM || "";

  return (
    <>
      <Head>
        <title>Class for me - Dạy và học trực tuyến</title>
        <meta name="keywords" content="Classforme" />
        <meta
          name="description"
          content="Hệ thống dạy học trực tuyến liên cấp tại Việt Nam. Học sinh được học tập với đội ngũ giáo viên giỏi toàn quốc mọi lúc mọi nơi, được tiếp cận những bài học thú vị với công cụ hỗ trợ trực quan."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={`/apple-touch-icon.png?v=${new Date()}`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`/favicon-32x32.png?v=${new Date()}`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`/favicon-16x16.png?v=${new Date()}`}
        />
        <link rel="manifest" href="/site.webmanifest"></link>
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.css"
          rel="stylesheet"
        ></link>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-X8QC26LQ5R"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${PUBLIC_GTM}');`,
          }}
        ></script>
      </Head>
      {/* {process.env.NEXT_PUBLIC_CHAT_SDK && <Script id="chat_sdk" src={process.env.NEXT_PUBLIC_CHAT_SDK} />} */}
      <GoogleOAuthProvider
        clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}
      >
        <Provider store={store}>
          <NextIntlClientProvider locale="vi" messages={vi}>
            <PageContent {...props} />
          </NextIntlClientProvider>
        </Provider>
      </GoogleOAuthProvider>
    </>
  );
}
