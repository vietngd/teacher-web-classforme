
import { OAuthProviders } from "@mfc/helpers/constants/constants";
import FacebookImg from "@mfc/assests/images/landing-page/fb.svg";
import FacebookLogin from 'react-facebook-login';
import CustomLink from "@mfc/nobi-components/common/CustomLink";
import { useSessionStorageFB } from "@mfc/nobi-hooks/account/useSessionStorageFB";
import { useTranslations } from "next-intl";

interface Props {
  loginTypes: any;
  loginSocialAsync: Function,
  removeLoginTypeAsync: Function,
}

const ConnectFacebook = (props: Props) => {
  const t = useTranslations()
  const { loginSocialAsync, removeLoginTypeAsync, loginTypes } = props;
  const [removeFb] = useSessionStorageFB();
  return (
    <div className="flex items-start gap-2">
      <img src={FacebookImg.src} alt="facebook" width={24} />
      <div className="md:text-16-24 text-14-20 font-inter-500">
        {t('IDS_CONNECTED_TO_ACCOUNT')} {loginTypes[OAuthProviders.Facebook].name || "Facebook"}
        <div className="relative ">
          {
            <div className={`${!loginTypes[OAuthProviders.Facebook].link ? "flex" : "hidden"} overflow-hidden w-[70px] h-[25px]`}>
              <FacebookLogin
                appId={process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || ''}
                autoLoad={false}
                cssClass={"border-none"}
                fields={'name,email,picture'}
                scope="email,user_gender"
                callback={async (response: any) => {
                  if (!loginTypes[OAuthProviders.Facebook].link) {
                    loginSocialAsync({
                      type: OAuthProviders.Facebook.toUpperCase(),
                      token: response.accessToken,
                    })
                  }
                }
                }
              />
            </div>
          }
          {
            loginTypes[OAuthProviders.Facebook].link ?
              <CustomLink label={t('IDS_DISCONNECT')} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"}
                onClick={() => {
                  removeLoginTypeAsync(OAuthProviders.Facebook.toUpperCase());
                  removeFb();
                }}
              />
              :
              <div className="pointer-events-none	absolute top-[0] w-full h-full bg-white">
                <CustomLink label={t('IDS_CONNECT')} className={"underline md:text-14-20 text-12-16 cursor-pointer text-primary"} onClick={() => { }} />
              </div>
          }
        </div>
      </div>
    </div>
  );
};

export default ConnectFacebook;
