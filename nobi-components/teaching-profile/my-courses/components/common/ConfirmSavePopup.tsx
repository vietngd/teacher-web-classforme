import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";

import { useTranslations } from "next-intl";
import Image from "next/image";

interface Props {
  showPopUpStatus: boolean;
  setShowPopUpStatus: Function;
  title?: string;
  subTitle?: string;
  onAccept: Function;
}
const ConfirmSavePopup = ({
  showPopUpStatus,
  setShowPopUpStatus,
  title,
  subTitle,
  onAccept,
}: Props) => {
  const t = useTranslations();
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setShowPopUpStatus(false);
      }}
      noBg
      open={showPopUpStatus}
      footer={
        <div className="flex justify-center gap-2 md:gap-4">
          <div>
            <ButtonCommon
              bgOnHover=""
              onClick={() => setShowPopUpStatus(false)}
              size="l"
              buttonType="primary"
              title={t("IDS_CANCEL")}
              disabled={false}
            />
          </div>
          <div>
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={() => onAccept()}
              size="l"
              buttonType="secondary"
              title={t("IDS_AGREE")}
              disabled={false}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col justify-center items-center gap-2 md:gap-6">
        <Image
          src={IcBirdMac.src}
          width={100}
          height={100}
          className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
          alt=""
        />
        <div className="text-center flex flex-col gap-1 text-14-20 md:text-16-24">
          <span className="font-inter-500 text-black text-14-20 md:text-16-24">
            {title || ""}
          </span>
          <span className="font-inter-400 text-[#6D6D6D] text-14-20 ">{`${
            subTitle || ""
          }`}</span>
        </div>
      </div>
    </DialogCommon>
  );
};
export default ConfirmSavePopup;
