import ZaloImg from "@mfc/assests/images/landing-page/google.png";
import { addLoginTypeAccount, addLoginTypeAccountOauth2 } from "@mfc/helpers/api/account";
import { CLIENT_ID } from "@mfc/helpers/constants/constants";
import { setToast } from "@mfc/redux/slices/common";
import { useGoogleLogin } from "@react-oauth/google";
import Image from "next/image";
import { useDispatch } from "react-redux";

interface Props {
  title: string;
  handleLoginSuccess: any;
}

const GoogleTypeLogin = ({ title, handleLoginSuccess }: Props) => {
  const dispatch = useDispatch();
  const loginSocial = async (params: any) => {
    try {
      const res: any = await addLoginTypeAccountOauth2(params);
      const data: any = res?.data?.data;
      if (data) {
        handleLoginSuccess(data);
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
        })
      );
    }
  };
  const login = useGoogleLogin({
    onSuccess: (credentialResponse) => {
      const token = credentialResponse?.access_token;
      loginSocial({
        type: "GOOGLE",
        token,
        clientId: CLIENT_ID,
      });
    },
    flow: "implicit",
  });

  return (
    <div
      onClick={() => login()}
      className="cursor-pointer h-[48px] lg:h-[48px] flex w-full items-center justify-center gap-3 px-4 rounded-[8px] bg-blue-100 border-2 border-blue-200"
    >
      <Image width={32} height={32} src={ZaloImg.src} alt="google" />
      <span className="tracking-[0.2px] text-14-20 lg:text-16-24 font-inter-400 whitespace-nowrap">{title}</span>
    </div>
  );
};

export default GoogleTypeLogin;
