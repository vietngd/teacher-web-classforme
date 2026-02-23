import birdCry from "@mfc/assests/images/BirdCry.svg";
import birdsinger from "@mfc/assests/images/bird-singer.png";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";

import Image from "next/image";
import { useTranslations } from "next-intl";

interface Props {
  showPopUpStatus: any;
  setShowPopUpStatus: Function;
}
const ConfirmReviewPopup = ({ showPopUpStatus, setShowPopUpStatus }: Props) => {
  const t = useTranslations()
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setShowPopUpStatus({});
      }}
      noBg
      open={showPopUpStatus?.open}
      footer={
        <div className="flex gap-3 m-auto justify-center">
          <ButtonCommon
            bgOnHover=""
            onClick={() => setShowPopUpStatus(false)}
            size="l"
            buttonType="primary"
            title={t('IDS_CANCEL')}
            disabled={false}
          />
          <ButtonCommon
            bgOnHover="#FD7D9E"
            onClick={() => showPopUpStatus?.onAccept()}
            size="l"
            buttonType="secondary"
            title={t('IDS_CONFIRM')}
            disabled={false}
          />
        </div>
      }
    >
      <div className="flex flex-col justify-center items-center gap-4 md:gap-6">
        {showPopUpStatus?.cry ? (
          <Image
            src={showPopUpStatus?.cry ? birdCry.src : birdsinger.src}
            width={100}
            height={100}
            className="w-[76px] h-[90px] md:w-[120px] md:h-[140px]"
            alt=""
          />
        ) : (
          <Image
            src={showPopUpStatus?.cry ? birdCry.src : birdsinger.src}
            width={100}
            height={100}
            className="w-[76px] h-[90px] md:w-[120px] md:h-[140px]"
            alt=""
          />
        )}
        <div
          className={`text-center text-14-20 md:text-24-32 ${showPopUpStatus?.isMaxW ? " max-w-md" : ""
            }`}
        >
          <span className="font-inter-700">{`${showPopUpStatus?.title || ""
            }?`}</span>
        </div>
      </div>
    </DialogCommon>
  );
};
export default ConfirmReviewPopup;
