import SuccessRefImg from "@mfc/assests/images/logo_header.svg";
import BirdOkImg from "@mfc/assests/icons/bird_ok.svg";
import Image from "next/image";
import LoadingPendingIcon from "@mfc/assests/images/sign-up/loading.gif";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface PageProps {
  title?: string;
  text: string;
}

const SuccessActionsPage = ({ text, title }: PageProps) => {
  const t = useTranslations();
  return (
    <div className="bg-gradient-login w-full h-full min-h-[100svh] flex">
      <div className="w-full flex bg-img-login py-[32px]">
        <div
          className={clsx(
            "w-[calc(100%_-_32px)] m-auto md:w-[490px] rounded-[30px]",
            "sm:shadow-v3 bg-white py-5 px-6 sm:p-8 flex flex-col"
          )}
        >
          <div className="w-full flex items-center justify-center mb-8">
            <Image
              alt="logo"
              loading="lazy"
              src={SuccessRefImg}
              width={237}
              height={74}
              className="h-[55px] sm:h-[74px] w-auto items-center"
            />
          </div>
          <div className="flex flex-col gap-5 items-center justify-center mb-10">
            <p className="text-24-36 text-center text-[#252EAE] font-inter-700">
              {title || t("IDS_CONGRATULATIONS")}
            </p>
            <Image
              className="mx-auto"
              src={BirdOkImg.src}
              width={167}
              height={192}
              alt="icon"
            />
            <p className="text-14-20 text-center text-black font-inter-400">
              {text}
            </p>
          </div>
          <Image
            className="mx-auto"
            src={LoadingPendingIcon.src}
            width={100}
            height={100}
            alt="icon"
          />
        </div>
      </div>
    </div>
  );
};

export default SuccessActionsPage;
