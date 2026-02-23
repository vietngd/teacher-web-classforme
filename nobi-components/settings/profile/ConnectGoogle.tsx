import { OAuthProviders } from "@mfc/helpers/constants/constants";
import GoogleImg from "@mfc/assests/images/landing-page/google.svg";
import CustomLink from "@mfc/nobi-components/common/CustomLink";
import { GoogleLogin } from "@react-oauth/google";
import { useTranslations } from "next-intl";

interface Props {
  loginTypes: any;
  loginSocialAsync: Function,
  removeLoginTypeAsync: Function,
}

const ConnectGoogle = (props: Props) => {
  const t = useTranslations()
  const { loginSocialAsync, removeLoginTypeAsync, loginTypes } = props;

  return (
    <div className="flex-1 flex items-start gap-2">
      <img src={GoogleImg.src} alt="google" width={24} />
      <div className="md:text-16-24 text-14-20 font-inter-500">
        {t('IDS_CONNECTED_TO_ACCOUNT')} {loginTypes[OAuthProviders.Google].name || "Google"}
        <div className="relative">
          {
            !loginTypes[OAuthProviders.Google].link &&
            <div className="overflow-hidden w-[70px] h-[25px]">
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  loginSocialAsync({
                    type: OAuthProviders.Google.toUpperCase(),
                    token: credentialResponse.credential,
                  })
                }}
                logo_alignment={"center"}
                type={"icon"}
                shape={"pill"}
                size={"small"}
                onError={() => {
                  console.log('Login Failed');
                }}
                containerProps={{
                }}
              />
            </div>
          }
          {
            loginTypes[OAuthProviders.Google].link ?
              <CustomLink label={t('IDS_DISCONNECT')} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"} onClick={() => removeLoginTypeAsync(OAuthProviders.Google.toUpperCase())} />
              :
              <div className="pointer-events-none absolute top-[0] w-full h-full bg-white">
                <CustomLink label={t('IDS_CONNECT')} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"} onClick={() => { }} />
              </div>
          }
        </div>
      </div>
    </div>
  );
};

export default ConnectGoogle;
