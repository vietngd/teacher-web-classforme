import { useRouter } from "next/router";
import { OAuthProviders, ZALO_TOKEN } from "@mfc/helpers/constants/constants";
import CustomLink from "@mfc/nobi-components/common/CustomLink";
import ZaloImg from "@mfc/assests/images/landing-page/zalo.svg";
import moment from "moment";
import { setCookie } from "cookies-next";
import { useTranslations } from "next-intl";

interface Props {
  loginTypes: any;
  loginSocialAsync: Function,
  removeLoginTypeAsync: Function,
}

const ConnectZalo = (props: Props) => {
  const t = useTranslations()
  const { loginSocialAsync, removeLoginTypeAsync, loginTypes } = props;
  const router = useRouter();
  const handleClick = (e: any) => {
    const link = `${window.location.origin}/account/settings/profile`;
    e.preventDefault();
    const stateZalo = moment().valueOf();
    setCookie("stateZalo", stateZalo);
    router.push(`https://oauth.zaloapp.com/v4/permission?app_id=${ZALO_TOKEN}&redirect_uri=${link}&state=${stateZalo}`);
  };


  return (
    <div className="flex-1 flex items-start gap-2">
      <img src={ZaloImg.src} alt="facebook" width={24} />
      <div className="md:text-16-24 text-14-20 font-inter-500">
        {t('IDS_CONNECTED_TO_ACCOUNT')} {loginTypes[OAuthProviders.Zalo].name || "Zalo"}
        <div>
          {
            loginTypes[OAuthProviders.Zalo].link ?
              <CustomLink label={t('IDS_DISCONNECT')} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"} onClick={() => removeLoginTypeAsync(OAuthProviders.Zalo.toUpperCase())} />
              :
              <CustomLink label={t("IDS_CONNECT")} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"} onClick={handleClick} />
          }
        </div>
      </div>
    </div>
  );
};

export default ConnectZalo;
