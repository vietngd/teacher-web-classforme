import MessageEmptyImg from "@mfc/assests/images/message-empty.svg";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface Props {
  isTitle?: boolean;
  isBorder?: boolean;
}

const MessageEmpty = ({ isTitle, isBorder }: Props) => {
  const t = useTranslations();

  return (
    <div
      className={`flex flex-1 flex-col justify-center items-center px-5 ${
        isBorder ? "border-x border-Neutral-Gray-4" : ""
      }`}
    >
      <div>
        <Image
          src={MessageEmptyImg.src}
          alt=""
          width={408}
          height={100}
          className="m-auto w-[202px] h-[100px] lg:w-[408px] lg:h-[202px]"
        />

        <div className="mt-4 lg:mt-16 text-center">
          {isTitle && (
            <div className="text-14-20 lg:text-20-28 font-inter-700 mb-1 md:mb-2 text-center">
              {t("IDS_NO_SELECTED_CONVERSATION")}
            </div>
          )}
          <div className="text-14-20 lg:text-16-24 font-inter-500 text-center">
            {t("IDS_START_CONVERSATION")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageEmpty;
