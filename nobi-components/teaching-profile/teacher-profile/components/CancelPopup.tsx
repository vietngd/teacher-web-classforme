import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import Image from "next/image";
import { MyCoursesItem } from "@mfc/helpers/interfaces/myTeacherCourses";
import { useTranslations } from "next-intl";

interface Props {
  showPopUpCancel: boolean,
  setShowPopUpCancel: Function,
  message: string,
  onAccept: Function,
}
const CancelPopup = ({ showPopUpCancel, setShowPopUpCancel, message, onAccept }: Props) => {
  const t = useTranslations()
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setShowPopUpCancel(false);
      }}
      noBg
      open={showPopUpCancel}
      footer={
        <div className="flex gap-4 mt-1 justify-center">
          <div>
            <ButtonCommon
              bgOnHover=""
              onClick={() => setShowPopUpCancel(false)}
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
        <Image src={IcBirdMac.src} width={100} height={100} className="w-[71px] h-[71px] md:w-[120px] md:h-[120px]" alt="" />
        <div className="text-center text-14-20 md:text-16-24">
          <span className="font-inter-400">{message}</span>
        </div>
      </div>
    </DialogCommon>
  )
}
export default CancelPopup;