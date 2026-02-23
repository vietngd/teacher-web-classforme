import birdErrow from "@mfc/assests/images/BirdCry.svg";
import birdLove from "@mfc/assests/images/bird_love.png";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";

import { useTranslations } from "next-intl";
import Image from "next/image";

interface Props {
  showPopUpStatus: boolean,
  statusExchange?: boolean | null,
  setShowPopUpStatus: Function,
  valueExchange?: string | null
}

const StatusExchangePointsPopUp = ({ showPopUpStatus, setShowPopUpStatus, statusExchange, valueExchange }: Props) => {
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
        <div className="flex justify-center">
          <div>
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={() => setShowPopUpStatus(false)}
              size="l"
              buttonType="secondary"
              title={t("IDS_AGREE")}
              disabled={false}
            />
          </div>
        </div>
      }
    >
      {
        statusExchange === true ? (
          <div className="flex flex-col gap-2 md:gap-6 items-center">
            <Image className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]" src={birdLove} width={120} height={120} alt="" />
            <p className="font-inter-400 text-14-20 md:text-16-24 text-center">
              {t("IDS_CONGRATS_POINTS_REDEEMED")} +<span className="font-inter-500">{valueExchange} {t("IDS_TO_WALLET")}</span>
            </p>
          </div>

        ) : (
          <div className="flex flex-col gap-2 md:gap-6 items-center">
            <Image className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]" src={birdErrow} width={120} height={120} alt="" />
            <p className="font-inter-400 text-14-20 md:text-16-24 text-center">
              {t("IDS_NOT_ENOUGH_POINTS")}
            </p>
          </div>

        )
      }

    </DialogCommon>
  )
}
export default StatusExchangePointsPopUp;