import ZaloImg from "@mfc/assests/images/landing-page/zalo.svg";
import { ZALO_TOKEN } from "@mfc/helpers/constants/constants";
import { saveCookie } from "@mfc/helpers/utils/common";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/router";

interface Props {
  title?: string;
}

const ZaloLogin = ({ title }: Props) => {
  const router = useRouter();
  const handleClick = (e: any) => {
    const link = `${window.location.protocol}//${window.location.host}/sign-in`;
    e.preventDefault();
    const stateZalo = moment().valueOf();
    saveCookie("stateZalo", stateZalo);
    router.push(`https://oauth.zaloapp.com/v4/permission?app_id=${ZALO_TOKEN}&redirect_uri=${link}&state=${stateZalo}`);
  };
  return (
    <div
      onClick={handleClick}
      className="cursor-pointer h-[48px] lg:h-[48px] flex w-full items-center justify-center gap-3 px-4 rounded-[8px] bg-blue-100 border-2 border-blue-200"
    >
      <Image width={32} height={32} src={ZaloImg.src} alt="Zalo" />
      <span className="tracking-[0.2px] text-14-20 lg:text-16-24 font-inter-400 whitespace-nowrap">{title}</span>
    </div>
  );
};

export default ZaloLogin;
